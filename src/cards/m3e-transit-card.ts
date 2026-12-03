import { LitElement, html, css, nothing, PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import type {
  HassEntity,
  HomeAssistant,
  M3ETransitCardConfig,
  M3ETransitLineEntry,
  M3ETransitTripConfig,
} from '../types/home-assistant';
import { m3eBaseStyles, m3eDialogStyles } from '../styles/m3e-tokens';
import {
  openModalDialog,
  closeModalDialog,
  forceCloseDialog,
} from '../utils/dialog-motion';
import { guardDialogTouchMove } from '../utils/scroll-lock';
import { getLocale } from '../utils/i18n';
import '../editors/m3e-transit-card-editor';

interface GtfsDepartureRaw {
  trip_id?: string;
  route_short_name?: string;
  route_id?: string;
  route?: string;
  route_color?: string;
  route_text_color?: string;
  route_type?: number | string;
  headsign?: string;
  trip_headsign?: string;
  destination?: string;
  origin_stop?: string;
  origin_stop_name?: string;
  stop_name?: string;
  destination_stop?: string;
  destination_stop_name?: string;
  departure?: string;
  departure_time?: string;
  departure_realtime?: string;
  scheduled_time?: string;
  arrival?: string;
  arrival_time?: string;
  arrival_realtime?: string;
  duration_min?: number;
  delay?: number;
  delay_rt?: number;
  delay_minutes?: number;
  minutes?: number;
  real_time?: boolean;
  is_realtime?: boolean;
  cancelled?: boolean;
  not_stopping?: boolean;
  no_boarding?: boolean;
  no_alighting?: boolean;
  short_turn_stop?: string;
  alerts?: Array<string | { text?: string; header_text?: string; cause?: string }>;
  occupancy_status?: string | number;
  icon?: string;
}

interface TransitLineMeta {
  entityId: string;
  line: string;
  bg: string;
  fg: string;
  modeIcon: string;
  restingLabel?: string;
  hasAlert: boolean;
  alertText?: string;
  quietSource: boolean;
  stopName?: string;
  positionsUrl?: string;
  routeUrl?: string;
  lat?: number;
  lon?: number;
}

interface NormalizedDeparture {
  id: string;
  entityId: string;
  line: string;
  lineBg: string;
  lineFg: string;
  modeIcon: string;
  origin: string;
  headsign: string;
  minutes: number;
  departureClock: string;
  scheduledClock: string;
  arrivalClock?: string;
  durationMin?: number;
  statusKind: 'on_time' | 'early' | 'delayed' | 'scheduled' | 'cancelled' | 'not_stopping';
  deltaMin: number;
  shortTurnStop?: string;
  alertText?: string;
  isRealtime: boolean;
  occupancyLevel: 0 | 1 | 2 | 3;
}

interface NormalizedJourney {
  id: string;
  name: string;
  from: string;
  to: string;
  legs: Array<{
    line: string;
    lineBg: string;
    lineFg: string;
    modeIcon: string;
    fromStop: string;
    toStop: string;
    departClock: string;
    arriveClock: string;
    isRealtime: boolean;
    notStopping?: boolean;
    walkMinAfter?: number;
    waitMinAfter?: number;
  }>;
  minutesUntilDepart: number;
  totalDurationMin: number;
  statusKind: 'on_time' | 'early' | 'delayed' | 'scheduled';
  deltaMin: number;
  entityId: string;
}

function normalizeHex(raw?: string): string | undefined {
  if (!raw) return undefined;
  const clean = raw.trim().replace(/^#/, '');
  return /^[0-9a-fA-F]{6}$/.test(clean) ? `#${clean}` : undefined;
}

function contrastText(hexBg: string): string {
  const c = hexBg.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 >= 150 ? '#111315' : '#FFFFFF';
}

function getModeIcon(routeType?: number | string, fallbackIcon?: string): string {
  if (typeof routeType === 'string') {
    const s = routeType.trim().toLowerCase();
    if (s.includes('tram') || s.includes('light')) return 'mdi:tram';
    if (s.includes('subway') || s.includes('metro')) return 'mdi:subway-variant';
    if (s.includes('rail') || s.includes('train')) return 'mdi:train';
    if (s.includes('ferry') || s.includes('boat')) return 'mdi:ferry';
    if (s.includes('bus')) return 'mdi:bus';
  }
  switch (Number(routeType)) {
    case 0:
      return 'mdi:tram';
    case 1:
      return 'mdi:subway-variant';
    case 2:
      return 'mdi:train';
    case 4:
      return 'mdi:ferry';
    default:
      if (fallbackIcon && fallbackIcon.startsWith('mdi:')) return fallbackIcon;
      return 'mdi:bus';
  }
}

function parseTimestampMs(raw?: string, nowMs = Date.now()): number | null {
  if (!raw || typeof raw !== 'string') return null;
  const s = raw.trim();
  if (!s) return null;

  // ISO 8601 or "YYYY-MM-DD HH:MM:SS" (standard vingerha/gtfs2 format)
  if (/^\d{4}-\d{2}-\d{2}[T\s]\d{1,2}:\d{2}/.test(s)) {
    const normalized = s.includes('T') ? s : s.replace(' ', 'T');
    const ms = Date.parse(normalized);
    if (!Number.isNaN(ms)) return ms;
  }

  // Plain "HH:MM" or "HH:MM:SS"
  const m = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (m) {
    const target = new Date(nowMs);
    target.setHours(Number(m[1]), Number(m[2]), Number(m[3] || 0), 0);
    let diffMin = (target.getTime() - nowMs) / 60000;
    if (diffMin < -720) target.setDate(target.getDate() + 1);
    else if (diffMin > 720) target.setDate(target.getDate() - 1);
    return target.getTime();
  }

  return null;
}

function formatClock(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const s = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}[T\s]\d{1,2}:\d{2}/.test(s)) {
    const d = new Date(s.includes('T') ? s : s.replace(' ', 'T'));
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  }
  const m = s.match(/(\d{1,2}):(\d{2})/);
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : '';
}

function parseMinutesFromNow(dep: GtfsDepartureRaw, nowMs: number): number {
  if (typeof dep.minutes === 'number' && !Number.isNaN(dep.minutes)) {
    return Math.round(dep.minutes);
  }
  const rawTime = dep.departure_realtime || dep.departure_time || dep.departure;
  const ms = parseTimestampMs(rawTime, nowMs);
  if (ms !== null) {
    return Math.round((ms - nowMs) / 60000);
  }
  return 0;
}

function parseOccupancy(raw?: string | number): 0 | 1 | 2 | 3 {
  if (raw === undefined || raw === null) return 0;
  const s = String(raw).toUpperCase();
  if (s.includes('EMPTY') || s.includes('MANY') || raw === 0 || raw === 1) return 1;
  if (s.includes('FEW') || raw === 2) return 2;
  if (s.includes('STANDING') || s.includes('CRUSHED') || s.includes('FULL') || Number(raw) >= 3) {
    return 3;
  }
  return 0;
}

function normalizePlaceName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase();
}

function toFiniteCoord(val: unknown): number | undefined {
  const n = Number(val);
  return Number.isFinite(n) && Math.abs(n) > 0.0001 ? n : undefined;
}

@customElement('m3e-transit-card')
export class M3eTransitCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETransitCardConfig;
  @state() private _pressed = false;
  @state() private _nowMs = Date.now();

  // Header & filtering state
  @state() private _viewMode: 'lines' | 'journeys' = 'lines';
  @state() private _selectedLine: string | null = null;
  @state() private _selectedTripKey: string | null = null;
  @state() private _showPrevious = false;

  // Modal Bottom Sheet state
  @state() private _popupOpen = false;
  @state() private _isClosing = false;
  @state() private _sheetMode: 'departure' | 'journey' | 'map' = 'departure';
  @state() private _activeDep: NormalizedDeparture | null = null;
  @state() private _activeJourney: NormalizedJourney | null = null;
  @state() private _mapLocked = false;
  @state() private _mapZoom = 1;

  @query('dialog.m3e-dialog') private _dialogEl?: HTMLDialogElement;
  @query('.m3e-dialog-surface') private _surfaceEl?: HTMLElement;

  // Remember line identity even when offline/night
  private _identityCache = new Map<
    string,
    { line: string; bg: string; fg: string; modeIcon: string }
  >();
  private _clockTimer?: number;

  public setConfig(config: M3ETransitCardConfig): void {
    const entries = this._normalizeEntries(config);
    if (!entries.length) {
      throw new Error('Please define at least one GTFS2 sensor in lines or entities');
    }
    this._config = {
      max_departures: 4,
      max_transfer_wait: 120,
      show_duration: true,
      show_previous: false,
      show_map: true,
      mode_icons: true,
      wide: true,
      transparent: false,
      ...config,
    };
    this._showPrevious = Boolean(this._config.show_previous);
    if (this._config.trips && this._config.trips.length > 0) {
      this._viewMode = 'journeys';
    }
  }

  private _normalizeEntries(config?: M3ETransitCardConfig): M3ETransitLineEntry[] {
    if (!config) return [];
    if (Array.isArray(config.lines) && config.lines.length) {
      return config.lines
        .map((item) => (typeof item === 'string' ? { entity: item } : item))
        .filter((e) => Boolean(e.entity));
    }
    if (Array.isArray(config.entities) && config.entities.length) {
      return config.entities.filter(Boolean).map((entity) => ({ entity }));
    }
    if (config.entity) {
      return [{ entity: config.entity }];
    }
    return [];
  }

  public getCardSize(): number {
    const rows = this._config?.max_departures ?? 4;
    return Math.ceil((148 + rows * 68) / 50);
  }

  public getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: 'auto' as const,
      min_rows: 4,
    };
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement('m3e-transit-card-editor');
  }

  public static getStubConfig(hass?: HomeAssistant): M3ETransitCardConfig {
    const gtfsSensors = hass
      ? Object.keys(hass.states)
          .filter((id) => {
            if (!id.startsWith('sensor.')) return false;
            const ent = hass.states[id];
            const attrs = ent?.attributes ?? {};
            return (
              id.toLowerCase().includes('gtfs') ||
              Array.isArray(attrs.next_departures_lines) ||
              Array.isArray(attrs.next_departures) ||
              attrs.origin_stop_name !== undefined
            );
          })
          .slice(0, 3)
      : [];
    return {
      type: 'custom:m3e-transit-card',
      entities: gtfsSensors.length ? gtfsSensors : ['sensor.gtfs2_stop'],
      max_departures: 4,
      show_duration: true,
      show_map: true,
      mode_icons: true,
      wide: true,
    };
  }

  public static getEntitySuggestion(
    hass: HomeAssistant,
    entityId: string,
  ): { config: M3ETransitCardConfig } | null {
    if (!entityId.startsWith('sensor.')) return null;
    const ent = hass.states[entityId];
    const attrs = ent?.attributes ?? {};
    const isGtfs =
      Array.isArray(attrs.next_departures_lines) ||
      Array.isArray(attrs.next_departures) ||
      Array.isArray(attrs.departures) ||
      attrs.origin_stop_name !== undefined ||
      entityId.toLowerCase().includes('gtfs');
    if (!isGtfs) return null;
    return {
      config: {
        type: 'custom:m3e-transit-card',
        entities: [entityId],
        max_departures: 4,
        show_duration: true,
        show_map: true,
        mode_icons: true,
        wide: true,
      },
    };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._clockTimer = window.setInterval(() => {
      this._nowMs = Date.now();
    }, 15000);
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._clockTimer) {
      window.clearInterval(this._clockTimer);
      this._clockTimer = undefined;
    }
    forceCloseDialog(this._dialogEl, this._surfaceEl, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._activeDep = null;
      this._activeJourney = null;
    });
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (
      changedProps.has('_config') ||
      changedProps.has('_pressed') ||
      changedProps.has('_nowMs') ||
      changedProps.has('_viewMode') ||
      changedProps.has('_selectedLine') ||
      changedProps.has('_selectedTripKey') ||
      changedProps.has('_showPrevious') ||
      changedProps.has('_popupOpen') ||
      changedProps.has('_isClosing') ||
      changedProps.has('_sheetMode') ||
      changedProps.has('_activeDep') ||
      changedProps.has('_activeJourney') ||
      changedProps.has('_mapLocked') ||
      changedProps.has('_mapZoom')
    ) {
      return true;
    }
    if (changedProps.has('hass') && this._config && this.hass && !this._isClosing) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (!oldHass) return true;
      if (oldHass.language !== this.hass.language) return true;
      if (oldHass.themes?.darkMode !== this.hass.themes?.darkMode) return true;
      const entries = this._normalizeEntries(this._config);
      return entries.some((e) => oldHass.states[e.entity] !== this.hass!.states[e.entity]);
    }
    return false;
  }

  private _isItalian(): boolean {
    const lang = this.hass ? getLocale(this.hass) : 'en';
    return lang.toLowerCase().startsWith('it');
  }

  private _resolvePlaceAlias(stopName: string): string {
    if (!this._config?.places || !stopName) return stopName;
    const norm = normalizePlaceName(stopName);
    for (const [place, aliases] of Object.entries(this._config.places)) {
      if (normalizePlaceName(place) === norm) return place;
      if (aliases.some((a) => normalizePlaceName(a) === norm)) return place;
    }
    return stopName;
  }

  /**
   * Extract normalized GtfsDepartureRaw[] from any vingerha/gtfs2 sensor:
   * - Local stop / multi-line sensor (`next_departures_lines`)
   * - Detailed departure list (`next_departures_detailed` or object[] in `next_departures` / `departures`)
   * - Standard vingerha/gtfs2 route sensor (`next_departures` as ISO/datetime `string[]` + `origin_stop_departure_*` attrs)
   * - Single-departure fallback (numeric minutes or HH:MM state)
   */
  private _extractRawDepartures(ent: HassEntity, fallbackLine: string): GtfsDepartureRaw[] {
    const attrs = ent.attributes as Record<string, unknown>;

    // 1. vingerha/gtfs2 Local Stop multi-line array (`next_departures_lines`)
    if (Array.isArray(attrs.next_departures_lines) && attrs.next_departures_lines.length > 0) {
      return attrs.next_departures_lines
        .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
        .map((row) => ({
          ...(row as GtfsDepartureRaw),
          route_short_name: String(
            row.route_short_name ?? row.route ?? row.route_id ?? fallbackLine,
          ),
          departure_time: String(row.departure_realtime ?? row.departure_time ?? row.departure ?? ''),
          scheduled_time: String(row.scheduled_time ?? row.departure ?? row.departure_time ?? ''),
          arrival_time: row.arrival_realtime
            ? String(row.arrival_realtime)
            : row.arrival_time
              ? String(row.arrival_time)
              : row.arrival
                ? String(row.arrival)
                : undefined,
          origin_stop: String(row.stop_name ?? row.origin_stop ?? attrs.origin_stop_name ?? ''),
          headsign: String(row.headsign ?? row.trip_headsign ?? row.destination ?? ''),
          delay:
            typeof row.delay_rt === 'number'
              ? row.delay_rt
              : typeof row.delay === 'number'
                ? row.delay
                : undefined,
          real_time: Boolean(row.real_time || row.is_realtime || row.departure_realtime),
        }));
    }

    // 2. Detailed list (`next_departures_detailed` / `departures` / `next_departures`)
    const candidateArray =
      (Array.isArray(attrs.next_departures_detailed) && attrs.next_departures_detailed.length > 0
        ? attrs.next_departures_detailed
        : Array.isArray(attrs.next_departures) && attrs.next_departures.length > 0
          ? attrs.next_departures
          : Array.isArray(attrs.departures) && attrs.departures.length > 0
            ? attrs.departures
            : null) as unknown[] | null;

    if (candidateArray) {
      const originDep = String(
        attrs.origin_stop_departure_realtime ?? attrs.origin_stop_departure_time ?? '',
      );
      const destArr = String(
        attrs.destination_stop_arrival_realtime ?? attrs.destination_stop_arrival_time ?? '',
      );
      const originMs = parseTimestampMs(originDep, this._nowMs);
      const destMs = parseTimestampMs(destArr, this._nowMs);
      const inferredDuration =
        originMs !== null && destMs !== null && destMs > originMs
          ? Math.round((destMs - originMs) / 60000)
          : undefined;
      const sensorDelay =
        typeof attrs.origin_stop_delay === 'number'
          ? attrs.origin_stop_delay
          : typeof attrs.delay_rt === 'number'
            ? attrs.delay_rt
            : typeof attrs.delay === 'number'
              ? attrs.delay
              : undefined;
      const sensorHasRt = Boolean(
        attrs.origin_stop_departure_realtime ||
          attrs.destination_stop_arrival_realtime ||
          attrs.delay_rt !== undefined,
      );

      return candidateArray
        .map((item, idx): GtfsDepartureRaw | null => {
          if (typeof item === 'string') {
            // Standard vingerha/gtfs2 route sensor: `next_departures` is string[] of timestamps!
            const isFirst = idx === 0;
            const depStr = isFirst && attrs.origin_stop_departure_realtime
              ? String(attrs.origin_stop_departure_realtime)
              : item;
            return {
              route_short_name: String(attrs.route_short_name ?? fallbackLine),
              route_color: attrs.route_color ? String(attrs.route_color) : undefined,
              route_text_color: attrs.route_text_color ? String(attrs.route_text_color) : undefined,
              route_type: attrs.route_type as number | string | undefined,
              origin_stop: String(attrs.origin_stop_name ?? attrs.stop_name ?? ''),
              headsign: String(
                attrs.trip_headsign ??
                  attrs.headsign ??
                  attrs.destination_stop_name ??
                  attrs.route_long_name ??
                  fallbackLine,
              ),
              departure_time: depStr,
              scheduled_time: item,
              arrival_time: isFirst && destArr ? destArr : undefined,
              duration_min: inferredDuration,
              delay: isFirst ? sensorDelay : undefined,
              real_time: isFirst ? sensorHasRt : false,
            };
          }
          if (item && typeof item === 'object') {
            return item as GtfsDepartureRaw;
          }
          return null;
        })
        .filter((x): x is GtfsDepartureRaw => x !== null);
    }

    // 3. Single-departure route sensor fallback (e.g. `origin_stop_departure_time` or numeric state)
    const directDep = String(
      attrs.origin_stop_departure_realtime ?? attrs.origin_stop_departure_time ?? '',
    ).trim();
    const numericState = /^\d+(\.\d+)?$/.test(String(ent.state ?? '').trim())
      ? Number(ent.state)
      : null;

    if (directDep || numericState !== null || /^\d{1,2}:\d{2}/.test(String(ent.state ?? ''))) {
      const destArr = String(
        attrs.destination_stop_arrival_realtime ?? attrs.destination_stop_arrival_time ?? '',
      ).trim();
      const depTime = directDep || (/^\d{1,2}:\d{2}/.test(ent.state) ? ent.state : undefined);
      const originMs = parseTimestampMs(depTime, this._nowMs);
      const destMs = parseTimestampMs(destArr, this._nowMs);
      const durationMin =
        originMs !== null && destMs !== null && destMs > originMs
          ? Math.round((destMs - originMs) / 60000)
          : undefined;

      return [
        {
          route_short_name: String(attrs.route_short_name ?? fallbackLine),
          route_color: attrs.route_color ? String(attrs.route_color) : undefined,
          route_text_color: attrs.route_text_color ? String(attrs.route_text_color) : undefined,
          route_type: attrs.route_type as number | string | undefined,
          origin_stop: String(attrs.origin_stop_name ?? attrs.stop_name ?? ''),
          headsign: String(
            attrs.trip_headsign ??
              attrs.headsign ??
              attrs.destination_stop_name ??
              attrs.route_long_name ??
              fallbackLine,
          ),
          departure_time: depTime,
          scheduled_time: String(attrs.origin_stop_departure_time ?? depTime ?? ''),
          arrival_time: destArr || undefined,
          duration_min: durationMin,
          minutes: depTime ? undefined : (numericState ?? undefined),
          delay:
            typeof attrs.origin_stop_delay === 'number'
              ? attrs.origin_stop_delay
              : typeof attrs.delay_rt === 'number'
                ? attrs.delay_rt
                : typeof attrs.delay === 'number'
                  ? attrs.delay
                  : undefined,
          real_time: Boolean(attrs.origin_stop_departure_realtime || attrs.delay_rt !== undefined),
        },
      ];
    }

    return [];
  }

  private _collectData(): {
    lineMetas: TransitLineMeta[];
    departures: NormalizedDeparture[];
    journeys: NormalizedJourney[];
    alerts: string[];
    defaultTitle: string;
    hasRealtime: boolean;
  } {
    const entries = this._normalizeEntries(this._config);
    const lineMetas: TransitLineMeta[] = [];
    const departures: NormalizedDeparture[] = [];
    const alertSet = new Set<string>();
    const seenChipLines = new Set<string>();
    let defaultTitle = '';
    let hasRealtime = false;

    if (!this.hass) {
      return { lineMetas, departures, journeys: [], alerts: [], defaultTitle, hasRealtime };
    }

    for (const entry of entries) {
      const ent = this.hass.states[entry.entity];
      const attrs = (ent?.attributes ?? {}) as Record<string, unknown>;
      const cached = this._identityCache.get(entry.entity);

      const isUnavailable = !ent || ent.state === 'unavailable' || ent.state === 'unknown';
      const rawLine =
        entry.line ||
        (attrs.route_short_name ? String(attrs.route_short_name) : '') ||
        cached?.line ||
        String(attrs.friendly_name ?? entry.entity).slice(0, 6) ||
        '?';

      const bg =
        normalizeHex(entry.color) ||
        normalizeHex(attrs.route_color ? String(attrs.route_color) : undefined) ||
        cached?.bg ||
        'var(--md-sys-color-primary-container)';

      const fg =
        normalizeHex(attrs.route_text_color ? String(attrs.route_text_color) : undefined) ||
        (bg.startsWith('#') ? contrastText(bg) : 'var(--md-sys-color-on-primary-container)');

      const modeIcon =
        attrs.route_type !== undefined
          ? getModeIcon(attrs.route_type as number | string, attrs.icon ? String(attrs.icon) : undefined)
          : cached?.modeIcon || getModeIcon(undefined, attrs.icon ? String(attrs.icon) : undefined);

      if (!isUnavailable) {
        this._identityCache.set(entry.entity, { line: rawLine, bg, fg, modeIcon });
      }

      const stopName = String(attrs.origin_stop_name ?? attrs.stop_name ?? '').trim() || undefined;
      if (!defaultTitle && stopName) defaultTitle = this._resolvePlaceAlias(stopName);

      // Operator alerts
      let lineAlertText: string | undefined;
      const rawAlerts = attrs.alerts;
      if (Array.isArray(rawAlerts) && rawAlerts.length) {
        for (const al of rawAlerts) {
          const text =
            typeof al === 'string'
              ? al
              : (al as { text?: string; header_text?: string })?.text ||
                (al as { text?: string; header_text?: string })?.header_text;
          if (text) {
            if (!lineAlertText) lineAlertText = text;
            alertSet.add(`${rawLine}: ${text}`);
          }
        }
      } else if (typeof attrs.alert === 'string' && attrs.alert.trim()) {
        lineAlertText = attrs.alert.trim();
        alertSet.add(`${rawLine}: ${lineAlertText}`);
      }

      const listToParse = isUnavailable ? [] : this._extractRawDepartures(ent, rawLine);

      // Detect resting line
      let restingLabel: string | undefined;
      if (!isUnavailable && listToParse.length === 0) {
        const d = attrs.resumes_in_days;
        if (d === 1) restingLabel = this._isItalian() ? 'Domani' : 'Tomorrow';
        else if (typeof d === 'number' && d > 1) {
          restingLabel = this._isItalian() ? `Tra ${d}g` : `In ${d}d`;
        } else {
          restingLabel = this._isItalian() ? 'Nessuna corsa' : 'No service';
        }
      }

      const isMultiLineStopSensor =
        Array.isArray(attrs.next_departures_lines) && attrs.next_departures_lines.length > 0;

      const lat = toFiniteCoord(attrs.latitude ?? attrs.origin_stop_latitude);
      const lon = toFiniteCoord(attrs.longitude ?? attrs.origin_stop_longitude);

      if (!isMultiLineStopSensor) {
        seenChipLines.add(rawLine);
        lineMetas.push({
          entityId: entry.entity,
          line: rawLine,
          bg,
          fg,
          modeIcon,
          restingLabel,
          hasAlert: Boolean(lineAlertText),
          alertText: lineAlertText,
          quietSource: isUnavailable,
          stopName,
          positionsUrl: entry.positions_url || (attrs.positions_url ? String(attrs.positions_url) : undefined),
          routeUrl: entry.route_url || (attrs.route_url ? String(attrs.route_url) : undefined),
          lat,
          lon,
        });
      }

      if (isUnavailable) continue;

      listToParse.forEach((raw, idx) => {
        if (raw.no_boarding) return;

        const depLine = String(raw.route_short_name || raw.route || raw.route_id || rawLine).trim();
        const depBg = normalizeHex(raw.route_color) || bg;
        const depFg =
          normalizeHex(raw.route_text_color) ||
          (depBg.startsWith('#') ? contrastText(depBg) : fg);
        const depModeIcon = getModeIcon(
          raw.route_type ?? (attrs.route_type as number | string | undefined),
          raw.icon ?? (attrs.icon ? String(attrs.icon) : undefined),
        );

        // For multi-line local_stop sensors, auto-register each distinct line as a Filter Chip!
        if (isMultiLineStopSensor && !seenChipLines.has(depLine)) {
          seenChipLines.add(depLine);
          lineMetas.push({
            entityId: entry.entity,
            line: depLine,
            bg: depBg,
            fg: depFg,
            modeIcon: depModeIcon,
            hasAlert: Boolean(lineAlertText),
            alertText: lineAlertText,
            quietSource: false,
            stopName: raw.origin_stop || raw.stop_name || stopName,
            positionsUrl: entry.positions_url || (attrs.positions_url ? String(attrs.positions_url) : undefined),
            routeUrl: entry.route_url || (attrs.route_url ? String(attrs.route_url) : undefined),
            lat,
            lon,
          });
        }

        const minutes = parseMinutesFromNow(raw, this._nowMs);
        // Keep cancelled/not_stopping visible up to 5 min past departure
        if ((raw.cancelled || raw.not_stopping) && minutes < -5) return;

        let deltaMin = 0;
        if (typeof raw.delay_minutes === 'number') deltaMin = Math.round(raw.delay_minutes);
        else if (typeof raw.delay_rt === 'number') {
          deltaMin =
            Math.abs(raw.delay_rt) > 90 ? Math.round(raw.delay_rt / 60) : Math.round(raw.delay_rt);
        } else if (typeof raw.delay === 'number') {
          deltaMin = Math.abs(raw.delay) > 90 ? Math.round(raw.delay / 60) : Math.round(raw.delay);
        }

        const isRealtime = Boolean(
          raw.real_time || raw.is_realtime || raw.departure_realtime || deltaMin !== 0,
        );
        if (isRealtime) hasRealtime = true;

        let statusKind: NormalizedDeparture['statusKind'] = 'scheduled';
        if (raw.cancelled) statusKind = 'cancelled';
        else if (raw.not_stopping) statusKind = 'not_stopping';
        else if (deltaMin > 0) statusKind = 'delayed';
        else if (deltaMin < 0) statusKind = 'early';
        else if (isRealtime) statusKind = 'on_time';

        const firstRawAlert = raw.alerts?.[0];
        const depAlert =
          typeof firstRawAlert === 'string'
            ? firstRawAlert
            : firstRawAlert?.text || firstRawAlert?.header_text;
        if (depAlert) alertSet.add(`${depLine}: ${depAlert}`);

        const departClock = formatClock(raw.departure_realtime || raw.departure_time || raw.departure);
        const schedClock = formatClock(raw.scheduled_time || raw.departure_time || raw.departure);
        const arrClock = raw.no_alighting
          ? undefined
          : formatClock(raw.arrival_realtime || raw.arrival_time || raw.arrival);

        departures.push({
          id: `${entry.entity}-${depLine}-${idx}-${departClock || minutes}`,
          entityId: entry.entity,
          line: depLine,
          lineBg: depBg,
          lineFg: depFg,
          modeIcon: depModeIcon,
          origin: this._resolvePlaceAlias(raw.origin_stop || raw.stop_name || stopName || ''),
          headsign:
            raw.headsign ||
            raw.trip_headsign ||
            raw.destination_stop ||
            raw.destination_stop_name ||
            raw.destination ||
            (attrs.destination_stop_name ? String(attrs.destination_stop_name) : '') ||
            (attrs.friendly_name ? String(attrs.friendly_name) : '') ||
            depLine,
          minutes,
          departureClock: departClock,
          scheduledClock: schedClock,
          arrivalClock: arrClock,
          durationMin: raw.duration_min,
          statusKind,
          deltaMin: Math.abs(deltaMin),
          shortTurnStop: raw.short_turn_stop,
          alertText: depAlert,
          isRealtime,
          occupancyLevel: parseOccupancy(raw.occupancy_status),
        });
      });
    }

    departures.sort((a, b) => a.minutes - b.minutes);
    const journeys = this._buildJourneys(departures);

    return {
      lineMetas,
      departures,
      journeys,
      alerts: Array.from(alertSet),
      defaultTitle,
      hasRealtime,
    };
  }

  private _buildJourneys(departures: NormalizedDeparture[]): NormalizedJourney[] {
    const journeys: NormalizedJourney[] = [];
    const configuredTrips = this._config?.trips ?? [];
    const maxWait = this._config?.max_transfer_wait ?? 120;

    if (!configuredTrips.length) {
      departures
        .filter((d) => d.minutes >= 0 && d.statusKind !== 'cancelled')
        .forEach((d) => {
          journeys.push({
            id: `direct-${d.id}`,
            name: d.headsign,
            from: d.origin || (this._isItalian() ? 'Fermata' : 'Origin'),
            to: d.headsign,
            legs: [
              {
                line: d.line,
                lineBg: d.lineBg,
                lineFg: d.lineFg,
                modeIcon: d.modeIcon,
                fromStop: d.origin || (this._isItalian() ? 'Partenza' : 'Origin'),
                toStop: d.shortTurnStop || d.headsign,
                departClock: d.departureClock,
                arriveClock: d.arrivalClock || '',
                isRealtime: d.isRealtime,
                notStopping: d.statusKind === 'not_stopping',
              },
            ],
            minutesUntilDepart: d.minutes,
            totalDurationMin: d.durationMin ?? 0,
            statusKind:
              d.statusKind === 'not_stopping' || d.statusKind === 'cancelled'
                ? 'scheduled'
                : d.statusKind,
            deltaMin: d.deltaMin,
            entityId: d.entityId,
          });
        });
      return journeys;
    }

    for (const rawTrip of configuredTrips) {
      const trip: M3ETransitTripConfig = Array.isArray(rawTrip)
        ? { from: rawTrip[0], to: rawTrip[1] }
        : rawTrip;

      const normFrom = normalizePlaceName(this._resolvePlaceAlias(trip.from));
      const normTo = normalizePlaceName(this._resolvePlaceAlias(trip.to));

      const firstLegs = departures.filter(
        (d) =>
          d.minutes >= 0 &&
          d.statusKind !== 'cancelled' &&
          normalizePlaceName(d.origin) === normFrom,
      );

      for (const leg1 of firstLegs) {
        const leg1Dest = normalizePlaceName(this._resolvePlaceAlias(leg1.headsign));
        if (leg1Dest === normTo) {
          journeys.push({
            id: `trip-direct-${leg1.id}`,
            name: trip.name || trip.to,
            from: trip.from,
            to: trip.to,
            legs: [
              {
                line: leg1.line,
                lineBg: leg1.lineBg,
                lineFg: leg1.lineFg,
                modeIcon: leg1.modeIcon,
                fromStop: trip.from,
                toStop: trip.to,
                departClock: leg1.departureClock,
                arriveClock: leg1.arrivalClock || '',
                isRealtime: leg1.isRealtime,
              },
            ],
            minutesUntilDepart: leg1.minutes,
            totalDurationMin: leg1.durationMin ?? 0,
            statusKind:
              leg1.statusKind === 'not_stopping' || leg1.statusKind === 'cancelled'
                ? 'scheduled'
                : leg1.statusKind,
            deltaMin: leg1.deltaMin,
            entityId: leg1.entityId,
          });
          continue;
        }

        const leg1ArrivalMin = leg1.minutes + (leg1.durationMin ?? 15);
        const connecting = departures.find(
          (d) =>
            d.entityId !== leg1.entityId &&
            d.statusKind !== 'cancelled' &&
            normalizePlaceName(d.origin) === leg1Dest &&
            normalizePlaceName(this._resolvePlaceAlias(d.headsign)) === normTo &&
            d.minutes >= leg1ArrivalMin + 2 &&
            d.minutes - leg1ArrivalMin <= maxWait,
        );

        if (connecting) {
          const waitMin = Math.max(0, connecting.minutes - leg1ArrivalMin - 2);
          const totalDur =
            (leg1.durationMin ?? 15) + 2 + waitMin + (connecting.durationMin ?? 10);
          journeys.push({
            id: `trip-chain-${leg1.id}-${connecting.id}`,
            name: trip.name || trip.to,
            from: trip.from,
            to: trip.to,
            legs: [
              {
                line: leg1.line,
                lineBg: leg1.lineBg,
                lineFg: leg1.lineFg,
                modeIcon: leg1.modeIcon,
                fromStop: trip.from,
                toStop: leg1.headsign,
                departClock: leg1.departureClock,
                arriveClock: leg1.arrivalClock || '',
                isRealtime: leg1.isRealtime,
                walkMinAfter: 2,
                waitMinAfter: waitMin,
              },
              {
                line: connecting.line,
                lineBg: connecting.lineBg,
                lineFg: connecting.lineFg,
                modeIcon: connecting.modeIcon,
                fromStop: connecting.origin,
                toStop: trip.to,
                departClock: connecting.departureClock,
                arriveClock: connecting.arrivalClock || '',
                isRealtime: connecting.isRealtime,
              },
            ],
            minutesUntilDepart: leg1.minutes,
            totalDurationMin: totalDur,
            statusKind:
              leg1.statusKind === 'not_stopping' || leg1.statusKind === 'cancelled'
                ? 'scheduled'
                : leg1.statusKind,
            deltaMin: leg1.deltaMin,
            entityId: leg1.entityId,
          });
        }
      }
    }

    journeys.sort((a, b) => a.minutesUntilDepart - b.minutesUntilDepart);
    return journeys;
  }

  private async _openSheet(
    mode: 'departure' | 'journey' | 'map',
    dep?: NormalizedDeparture,
    journey?: NormalizedJourney,
  ): Promise<void> {
    if (this._popupOpen && this._dialogEl) {
      if (this._dialogEl.open && this._dialogEl.matches(':modal')) return;
      this._popupOpen = false;
    }
    this._sheetMode = mode;
    this._activeDep = dep ?? null;
    this._activeJourney = journey ?? null;
    this._popupOpen = true;
    this._isClosing = false;
    await this.updateComplete;
    if (this._dialogEl && this._surfaceEl) {
      openModalDialog(this._dialogEl, this._surfaceEl, {
        onRequestClose: () => this._closeSheet(),
        onForceReset: () => {
          this._popupOpen = false;
          this._isClosing = false;
          this._activeDep = null;
          this._activeJourney = null;
        },
      });
    }
  }

  private _closeSheet(): void {
    if (!this._dialogEl || !this._surfaceEl || this._isClosing) return;
    this._isClosing = true;
    closeModalDialog(this._dialogEl, this._surfaceEl, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._activeDep = null;
      this._activeJourney = null;
    });
  }

  private _openMoreInfo(entityId: string): void {
    forceCloseDialog(this._dialogEl, this._surfaceEl, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._activeDep = null;
      this._activeJourney = null;
    });
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        bubbles: true,
        composed: true,
        detail: { entityId },
      }),
    );
  }

  private _handlePointerDown = (e: PointerEvent): void => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, [role="button"]')) return;
    this._pressed = true;
  };

  private _handlePointerRelease = (): void => {
    if (this._pressed) this._pressed = false;
  };

  private _getLiveMapEntities(lineMetas: TransitLineMeta[]): string[] {
    if (!this.hass) return [];
    const ids = new Set<string>();
    for (const m of lineMetas) {
      const ent = this.hass.states[m.entityId];
      if (
        ent &&
        toFiniteCoord(ent.attributes.latitude) !== undefined &&
        toFiniteCoord(ent.attributes.longitude) !== undefined
      ) {
        ids.add(m.entityId);
      }
    }
    // Also pick up any gtfs2 geo_location entities if present
    for (const id of Object.keys(this.hass.states)) {
      if (id.startsWith('geo_location.') && id.toLowerCase().includes('gtfs')) {
        ids.add(id);
      }
    }
    return Array.from(ids);
  }

  private _renderSheet(lineMetas: TransitLineMeta[]) {
    const it = this._isItalian();
    const dep = this._activeDep;
    const journey = this._activeJourney;

    const headerTitle =
      this._sheetMode === 'map'
        ? this._config?.title || this._config?.name || (it ? 'Mappa live' : 'Live map')
        : this._sheetMode === 'journey' && journey
          ? `${journey.from} → ${journey.to}`
          : dep
            ? dep.headsign
            : '';

    const headerSub =
      this._sheetMode === 'map'
        ? `${lineMetas.length} ${it ? 'linee monitorate' : 'tracked lines'}`
        : this._sheetMode === 'journey' && journey
          ? `${journey.legs.length > 1 ? `${journey.legs.length - 1} ${it ? 'cambio' : 'transfer'}` : it ? 'Diretto' : 'Direct'}${journey.totalDurationMin ? ` · ${journey.totalDurationMin} min` : ''}`
          : dep
            ? `${it ? 'Linea' : 'Line'} ${dep.line}`
            : '';

    const moreInfoEntity = dep?.entityId || journey?.entityId || lineMetas[0]?.entityId;
    const liveMapEntities = this._sheetMode === 'map' ? this._getLiveMapEntities(lineMetas) : [];
    const hasNativeHaMap =
      liveMapEntities.length > 0 &&
      typeof customElements !== 'undefined' &&
      Boolean(customElements.get('ha-map'));

    return html`
      <dialog
        class="m3e-dialog"
        @cancel=${(e: Event) => {
          e.preventDefault();
          this._closeSheet();
        }}
        @click=${(e: MouseEvent) => {
          if (e.target === this._dialogEl) this._closeSheet();
        }}
      >
        <div
          class="m3e-dialog-surface transit-sheet"
          @touchmove=${(e: TouchEvent) => guardDialogTouchMove(e, this._dialogEl)}
        >
          <div class="sheet-handle" aria-hidden="true"></div>

          <!-- Mandatory M3E Header: Close Left | Title Center | Action Right -->
          <div class="sheet-header">
            <button
              type="button"
              class="m3-icon-btn"
              aria-label=${it ? 'Chiudi' : 'Close'}
              @click=${() => this._closeSheet()}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>

            <div class="sheet-title-col">
              <span class="sheet-title">${headerTitle}</span>
              <span class="sheet-subtitle">${headerSub}</span>
            </div>

            ${moreInfoEntity
              ? html`
                  <button
                    type="button"
                    class="m3-icon-btn"
                    aria-label="More info"
                    @click=${() => this._openMoreInfo(moreInfoEntity)}
                  >
                    <ha-icon icon="mdi:information-outline"></ha-icon>
                  </button>
                `
              : html`<div class="header-spacer"></div>`}
          </div>

          <!-- Map Pane (Live ha-map when GPS/geo_location available, else Vector Schematic + M3 Small FABs) -->
          ${this._sheetMode === 'map'
            ? html`
                <div class="map-canvas">
                  ${hasNativeHaMap
                    ? html`
                        <ha-map
                          class="native-ha-map"
                          .hass=${this.hass}
                          .entities=${liveMapEntities}
                          .autoFit=${!this._mapLocked}
                          .fitZones=${false}
                          .darkMode=${this.hass?.themes?.darkMode !== false}
                        ></ha-map>
                      `
                    : html`
                        <div
                          class="map-stage"
                          style=${styleMap({ transform: `scale(${this._mapZoom})` })}
                        >
                          <svg class="map-svg" viewBox="0 0 360 220" aria-hidden="true">
                            ${lineMetas.map((meta, idx) => {
                              const y = 44 + idx * 44;
                              return html`
                                <path
                                  d="M 28 ${y} C 120 ${y - 16}, 220 ${y + 18}, 332 ${y}"
                                  fill="none"
                                  stroke=${meta.bg}
                                  stroke-width="5"
                                  stroke-linecap="round"
                                  stroke-dasharray=${meta.restingLabel ? '6 6' : 'none'}
                                  opacity=${meta.quietSource ? '0.4' : '0.92'}
                                ></path>
                                <circle cx="28" cy=${y} r="5" fill=${meta.bg}></circle>
                                <circle cx="332" cy=${y} r="5" fill=${meta.bg}></circle>
                              `;
                            })}
                          </svg>
                        </div>

                        <div class="map-fabs">
                          <button
                            type="button"
                            class="m3-small-fab"
                            aria-label="Zoom in"
                            @click=${() => {
                              this._mapZoom = Math.min(1.6, +(this._mapZoom + 0.15).toFixed(2));
                            }}
                          >
                            <ha-icon icon="mdi:plus"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="m3-small-fab"
                            aria-label="Zoom out"
                            @click=${() => {
                              this._mapZoom = Math.max(0.85, +(this._mapZoom - 0.15).toFixed(2));
                            }}
                          >
                            <ha-icon icon="mdi:minus"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class=${classMap({ 'm3-small-fab': true, locked: this._mapLocked })}
                            aria-label=${it ? 'Blocca vista' : 'Lock view'}
                            @click=${() => {
                              this._mapLocked = !this._mapLocked;
                            }}
                          >
                            <ha-icon
                              icon=${this._mapLocked ? 'mdi:lock' : 'mdi:lock-open-outline'}
                            ></ha-icon>
                          </button>
                        </div>
                      `}
                </div>

                <div class="sheet-meta-list">
                  ${lineMetas.map(
                    (m) => html`
                      <div class="sheet-meta-row">
                        <span
                          class="line-monogram"
                          style=${styleMap({ backgroundColor: m.bg, color: m.fg })}
                        >
                          ${m.line}
                        </span>
                        <div class="meta-text">
                          <span class="meta-primary">${m.stopName || m.entityId}</span>
                          <span class="meta-secondary">
                            ${m.quietSource
                              ? it
                                ? 'Sorgente silenziosa'
                                : 'Quiet source'
                              : m.restingLabel || (it ? 'Feed attivo' : 'Feed active')}
                          </span>
                        </div>
                      </div>
                    `,
                  )}
                </div>
              `
            : nothing}

          <!-- Journey Stepper Timeline -->
          ${this._sheetMode === 'journey' && journey
            ? html`
                <div class="stepper-card">
                  ${journey.legs.map(
                    (leg, i) => html`
                      <div class="stepper-leg">
                        <div class="stepper-rail">
                          <span
                            class="rail-dot"
                            style=${styleMap({ backgroundColor: leg.lineBg })}
                          ></span>
                          <span
                            class="rail-line"
                            style=${styleMap({ backgroundColor: leg.lineBg })}
                          ></span>
                          <span
                            class="rail-dot hollow"
                            style=${styleMap({ borderColor: leg.lineBg })}
                          ></span>
                        </div>
                        <div class="stepper-content">
                          <div class="leg-row">
                            <span class="leg-stop">${leg.fromStop}</span>
                            <span class="leg-clock">${leg.departClock}</span>
                          </div>
                          <div class="leg-badge-row">
                            <span
                              class="mini-plate"
                              style=${styleMap({ backgroundColor: leg.lineBg, color: leg.lineFg })}
                            >
                              <ha-icon .icon=${leg.modeIcon}></ha-icon>
                              ${leg.line}
                            </span>
                            ${leg.isRealtime
                              ? html`<span class="rt-tag">${it ? 'Tempo reale' : 'Realtime'}</span>`
                              : nothing}
                          </div>
                          <div class="leg-row">
                            <span class="leg-stop">${leg.toStop}</span>
                            <span class="leg-clock">
                              ${leg.notStopping
                                ? it
                                  ? 'Non ferma'
                                  : 'Not stopping'
                                : leg.arriveClock}
                            </span>
                          </div>
                        </div>
                      </div>

                      ${i < journey.legs.length - 1
                        ? html`
                            <div class="transfer-pill">
                              <ha-icon icon="mdi:walk"></ha-icon>
                              <span>
                                ${leg.walkMinAfter ?? 2} min ${it ? 'a piedi' : 'walk'} ·
                                ${leg.waitMinAfter ?? 3} min ${it ? 'attesa' : 'wait'}
                              </span>
                            </div>
                          `
                        : nothing}
                    `,
                  )}
                </div>
              `
            : nothing}

          <!-- Single Departure Detail -->
          ${this._sheetMode === 'departure' && dep
            ? html`
                <div class="dep-detail-card">
                  <div class="detail-top">
                    <span
                      class="line-monogram large"
                      style=${styleMap({ backgroundColor: dep.lineBg, color: dep.lineFg })}
                    >
                      ${dep.line}
                    </span>
                    <div class="detail-eta">
                      <span class="detail-eta-val">
                        ${dep.statusKind === 'cancelled'
                          ? it
                            ? 'Soppressa'
                            : 'Cancelled'
                          : dep.minutes <= 0
                            ? it
                              ? 'In arrivo'
                              : 'Due'
                            : `${dep.minutes} min`}
                      </span>
                      <span class="detail-eta-sub">
                        ${dep.departureClock}${dep.arrivalClock ? ` → ${dep.arrivalClock}` : ''}
                      </span>
                    </div>
                  </div>
                  ${dep.shortTurnStop
                    ? html`
                        <div class="detail-note">
                          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
                          <span>
                            ${it ? 'Corsa limitata a' : 'Terminates early at'} ${dep.shortTurnStop}
                          </span>
                        </div>
                      `
                    : nothing}
                  ${dep.alertText
                    ? html`
                        <div class="detail-note error">
                          <ha-icon icon="mdi:alert-outline"></ha-icon>
                          <span>${dep.alertText}</span>
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>
      </dialog>
    `;
  }

  protected render() {
    const it = this._isItalian();
    const { lineMetas, departures, journeys, alerts, defaultTitle, hasRealtime } =
      this._collectData();

    const title =
      this._config?.title ??
      this._config?.name ??
      (defaultTitle || (it ? 'Trasporti' : 'Transit'));

    const filteredDeps = this._selectedLine
      ? departures.filter((d) => d.line === this._selectedLine)
      : departures;

    const previousDeps = filteredDeps.filter((d) => d.minutes < 0);
    const upcomingDeps = filteredDeps
      .filter((d) => d.minutes >= 0)
      .slice(0, this._config?.max_departures ?? 4);

    const visibleDeps = this._showPrevious
      ? [...previousDeps.slice(-2), ...upcomingDeps]
      : upcomingDeps;

    const uniqueTripKeys = Array.from(
      new Map(journeys.map((j) => [`${j.from}→${j.to}`, j])).values(),
    );

    const visibleJourneys = (
      this._selectedTripKey
        ? journeys.filter((j) => `${j.from}→${j.to}` === this._selectedTripKey)
        : journeys
    ).slice(0, this._config?.max_departures ?? 4);

    const cardClasses = {
      'transit-root': true,
      'is-pressed': this._pressed,
      'is-wide-card': this._config?.wide !== false,
      'is-transparent': this._config?.transparent === true,
    };

    return html`
      <ha-card
        class=${classMap(cardClasses)}
        @pointerdown=${this._handlePointerDown}
        @pointerup=${this._handlePointerRelease}
        @pointerleave=${this._handlePointerRelease}
        @pointercancel=${this._handlePointerRelease}
      >
        <!-- Header Row -->
        <div class="header-row">
          <div class="title-group">
            <ha-icon class="header-icon" icon=${this._config?.icon || 'mdi:bus-stop'}></ha-icon>
            <div class="title-col">
              <span class="card-title">${title}</span>
              <span class="feed-sub">
                ${hasRealtime
                  ? it
                    ? 'Tempo reale · GTFS-RT'
                    : 'Realtime · GTFS-RT'
                  : it
                    ? 'Orario programmato'
                    : 'Scheduled'}
              </span>
            </div>
          </div>

          ${this._config?.show_map !== false
            ? html`
                <button
                  type="button"
                  class="m3-tonal-btn"
                  @click=${() => this._openSheet('map')}
                >
                  <ha-icon icon="mdi:map-outline"></ha-icon>
                  <span>${it ? 'Mappa' : 'Map'}</span>
                </button>
              `
            : nothing}
        </div>

        <!-- Official M3 Outlined Segmented Button (Lines | Journeys) -->
        <div
          class="m3-segmented-btn"
          role="group"
          aria-label=${it ? 'Modalità visualizzazione' : 'View mode'}
        >
          <button
            type="button"
            class=${classMap({ 'seg-segment': true, selected: this._viewMode === 'lines' })}
            aria-pressed=${String(this._viewMode === 'lines')}
            @click=${() => {
              this._viewMode = 'lines';
            }}
          >
            ${this._viewMode === 'lines'
              ? html`<ha-icon class="seg-check" icon="mdi:check"></ha-icon>`
              : nothing}
            <span>${it ? 'Linee' : 'Lines'}</span>
          </button>

          <button
            type="button"
            class=${classMap({ 'seg-segment': true, selected: this._viewMode === 'journeys' })}
            aria-pressed=${String(this._viewMode === 'journeys')}
            @click=${() => {
              this._viewMode = 'journeys';
            }}
          >
            ${this._viewMode === 'journeys'
              ? html`<ha-icon class="seg-check" icon="mdi:check"></ha-icon>`
              : nothing}
            <span>${it ? 'Viaggi' : 'Journeys'}</span>
          </button>
        </div>

        <!-- M3 Filter Chips Row -->
        ${this._viewMode === 'lines'
          ? html`
              <div class="chips-row">
                ${lineMetas.map((meta) => {
                  const selected = this._selectedLine === meta.line;
                  const disabled = Boolean(meta.restingLabel);
                  return html`
                    <button
                      type="button"
                      class=${classMap({
                        'm3-filter-chip': true,
                        selected,
                        disabled,
                      })}
                      @click=${() => {
                        this._selectedLine = selected ? null : meta.line;
                      }}
                    >
                      ${selected
                        ? html`<ha-icon class="chip-icon" icon="mdi:check"></ha-icon>`
                        : this._config?.mode_icons !== false
                          ? html`<ha-icon class="chip-icon" .icon=${meta.modeIcon}></ha-icon>`
                          : nothing}
                      <span
                        class="chip-dot"
                        style=${styleMap({ backgroundColor: meta.bg })}
                      ></span>
                      <span>${meta.line}</span>
                      ${meta.restingLabel
                        ? html`<span class="chip-rest">· ${meta.restingLabel}</span>`
                        : nothing}
                      ${meta.hasAlert
                        ? html`<span class="m3-small-badge" aria-label="Alert"></span>`
                        : nothing}
                    </button>
                  `;
                })}

                ${previousDeps.length > 0
                  ? html`
                      <button
                        type="button"
                        class="m3-text-btn"
                        @click=${() => {
                          this._showPrevious = !this._showPrevious;
                        }}
                      >
                        <ha-icon
                          icon=${this._showPrevious ? 'mdi:chevron-up' : 'mdi:chevron-down'}
                        ></ha-icon>
                        <span>${it ? 'Precedenti' : 'Previous'}</span>
                      </button>
                    `
                  : nothing}
              </div>
            `
          : uniqueTripKeys.length > 1
            ? html`
                <div class="chips-row">
                  ${uniqueTripKeys.map((j) => {
                    const key = `${j.from}→${j.to}`;
                    const selected = this._selectedTripKey === key;
                    return html`
                      <button
                        type="button"
                        class=${classMap({ 'm3-filter-chip': true, selected })}
                        @click=${() => {
                          this._selectedTripKey = selected ? null : key;
                        }}
                      >
                        ${selected
                          ? html`<ha-icon class="chip-icon" icon="mdi:check"></ha-icon>`
                          : nothing}
                        <span>${j.name}</span>
                      </button>
                    `;
                  })}
                </div>
              `
            : nothing}

        <!-- M3 Filled Card Alert Banner -->
        ${alerts.length > 0
          ? html`
              <div class="m3-alert-card" role="status">
                <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
                <span class="alert-text">${alerts[0]}</span>
              </div>
            `
          : nothing}

        <!-- M3 Expressive Segmented List Items -->
        ${this._viewMode === 'lines'
          ? html`
              <div class="segmented-list">
                ${visibleDeps.length === 0
                  ? html`
                      <div class="seg-item empty">
                        <ha-icon icon="mdi:bus-clock"></ha-icon>
                        <span>${it ? 'Nessuna partenza prevista' : 'No upcoming departures'}</span>
                      </div>
                    `
                  : visibleDeps.map((dep, idx) => {
                      const isStruck =
                        dep.statusKind === 'cancelled' || dep.statusKind === 'not_stopping';
                      const isFirstUpcoming =
                        !isStruck &&
                        dep.minutes >= 0 &&
                        idx === (this._showPrevious ? previousDeps.slice(-2).length : 0);

                      const statusText =
                        dep.statusKind === 'cancelled'
                          ? it
                            ? 'Soppressa'
                            : 'Cancelled'
                          : dep.statusKind === 'not_stopping'
                            ? it
                              ? 'Non ferma qui'
                              : 'Not stopping here'
                            : dep.statusKind === 'on_time'
                              ? it
                                ? 'In orario'
                                : 'On time'
                              : dep.statusKind === 'early'
                                ? `${it ? 'Anticipo' : 'Early'} ${dep.deltaMin} min`
                                : dep.statusKind === 'delayed'
                                  ? `+${dep.deltaMin} min`
                                  : it
                                    ? 'Programmato'
                                    : 'Scheduled';

                      return html`
                        <button
                          type="button"
                          class=${classMap({
                            'seg-item': true,
                            highlighted: isFirstUpcoming,
                            struck: isStruck,
                            past: dep.minutes < 0 && !isStruck,
                          })}
                          @click=${() => this._openSheet('departure', dep)}
                        >
                          <span
                            class="line-monogram"
                            style=${styleMap({ backgroundColor: dep.lineBg, color: dep.lineFg })}
                          >
                            ${dep.line}
                          </span>

                          <div class="item-body">
                            <span class="item-headline">${dep.headsign}</span>
                            <div class="item-supporting">
                              <span class=${classMap({ 'st-label': true, [dep.statusKind]: true })}>
                                ${statusText}
                              </span>
                              ${dep.departureClock
                                ? html`<span class=${classMap({ 'clock-val': true, struck: isStruck })}>
                                    · ${dep.departureClock}
                                  </span>`
                                : nothing}
                              ${this._config?.show_duration && dep.arrivalClock && !isStruck
                                ? html`<span>→ ${dep.arrivalClock}</span>`
                                : nothing}
                              ${dep.shortTurnStop
                                ? html`<span class="short-turn">· ${dep.shortTurnStop}</span>`
                                : nothing}
                            </div>
                          </div>

                          <div class="item-trailing">
                            ${isStruck
                              ? html`<ha-icon class="struck-icon" icon="mdi:cancel"></ha-icon>`
                              : html`
                                  <span class="eta-val">
                                    ${dep.minutes <= 0
                                      ? dep.minutes < 0
                                        ? `${Math.abs(dep.minutes)}`
                                        : it
                                          ? 'Ora'
                                          : 'Now'
                                      : dep.minutes}
                                  </span>
                                  ${dep.minutes !== 0
                                    ? html`<span class="eta-unit">
                                        ${dep.minutes < 0 ? (it ? 'fa' : 'ago') : 'min'}
                                      </span>`
                                    : nothing}
                                `}
                          </div>
                        </button>
                      `;
                    })}
              </div>
            `
          : html`
              <div class="segmented-list">
                ${visibleJourneys.length === 0
                  ? html`
                      <div class="seg-item empty">
                        <ha-icon icon="mdi:map-marker-path"></ha-icon>
                        <span>${it ? 'Nessun viaggio disponibile' : 'No journeys available'}</span>
                      </div>
                    `
                  : visibleJourneys.map(
                      (j, idx) => html`
                        <button
                          type="button"
                          class=${classMap({ 'seg-item': true, highlighted: idx === 0 })}
                          @click=${() => this._openSheet('journey', undefined, j)}
                        >
                          <span
                            class="line-monogram"
                            style=${styleMap({
                              backgroundColor: j.legs[0].lineBg,
                              color: j.legs[0].lineFg,
                            })}
                          >
                            ${j.legs[0].line}
                          </span>

                          <div class="item-body">
                            <span class="item-headline">${j.from} → ${j.to}</span>
                            <div class="item-supporting">
                              <span>${j.legs.map((l) => l.line).join(' → ')}</span>
                              ${j.totalDurationMin
                                ? html`<span>· ${j.totalDurationMin} min</span>`
                                : nothing}
                              ${j.legs.length > 1
                                ? html`<span>· ${j.legs.length - 1} ${it ? 'cambio' : 'transfer'}</span>`
                                : nothing}
                            </div>
                          </div>

                          <div class="item-trailing">
                            <span class="eta-val">${j.minutesUntilDepart}</span>
                            <span class="eta-unit">min</span>
                          </div>
                        </button>
                      `,
                    )}
              </div>
            `}
      </ha-card>

      ${this._popupOpen ? this._renderSheet(lineMetas) : nothing}
    `;
  }

  static styles = [
    m3eBaseStyles,
    m3eDialogStyles,
    css`
      :host {
        display: block;
        height: auto;
      }

      ha-card.transit-root {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-height: 200px;
        padding: 16px;
        box-sizing: border-box;
        overflow: hidden;
        color: var(--md-sys-color-on-surface);
        transition: transform var(--m3e-spring-spatial-fast, 350ms cubic-bezier(0.2, 0, 0, 1));
      }

      ha-card.transit-root.is-transparent {
        background: transparent !important;
        box-shadow: none !important;
        border: 0 !important;
        padding: 4px 2px;
      }

      ha-card.transit-root.is-pressed {
        transform: scale(var(--m3e-press-scale-tile, 0.965));
      }

      ha-card.transit-root.is-wide-card.is-pressed {
        transform: scale(var(--m3e-press-scale-card, 0.978));
      }

      /* Header */
      .header-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .title-group {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .header-icon {
        --mdc-icon-size: 24px;
        color: var(--md-sys-color-primary);
        flex-shrink: 0;
      }

      .title-col {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .card-title {
        font-size: 16px;
        font-weight: 600;
        line-height: 22px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .feed-sub {
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .m3-tonal-btn {
        appearance: none;
        border: none;
        cursor: pointer;
        height: 40px;
        padding: 0 16px;
        border-radius: 20px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background-color: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 600;
        flex-shrink: 0;
        -webkit-tap-highlight-color: transparent;
        transition:
          transform 180ms cubic-bezier(0.2, 0, 0, 1),
          border-radius 220ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3-tonal-btn:active {
        transform: scale(0.95);
        border-radius: 12px;
      }

      .m3-tonal-btn ha-icon {
        --mdc-icon-size: 18px;
      }

      /* Official M3 Outlined Segmented Button */
      .m3-segmented-btn {
        display: grid;
        grid-template-columns: 1fr 1fr;
        height: 40px;
        border: 1px solid var(--md-sys-color-outline);
        border-radius: 20px;
        overflow: hidden;
        background-color: transparent;
      }

      .seg-segment {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--md-sys-color-on-surface);
        font-family: inherit;
        font-size: 14px;
        font-weight: 500;
        letter-spacing: 0.1px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        padding: 0 12px;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color var(--m3e-spring-effects-fast, 150ms cubic-bezier(0.2, 0, 0, 1)),
          color var(--m3e-spring-effects-fast, 150ms cubic-bezier(0.2, 0, 0, 1));
      }

      .seg-segment + .seg-segment {
        border-left: 1px solid var(--md-sys-color-outline);
      }

      .seg-segment.selected {
        background-color: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
        font-weight: 600;
      }

      .seg-check {
        --mdc-icon-size: 18px;
      }

      /* M3 Filter Chips */
      .chips-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      .m3-filter-chip {
        position: relative;
        appearance: none;
        border: 1px solid var(--md-sys-color-outline-variant);
        background-color: transparent;
        color: var(--md-sys-color-on-surface);
        height: 32px;
        padding: 0 12px;
        border-radius: 8px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-family: inherit;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color var(--m3e-spring-effects-fast),
          border-color var(--m3e-spring-effects-fast),
          transform 160ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3-filter-chip:active {
        transform: scale(0.95);
      }

      .m3-filter-chip.selected {
        border-color: transparent;
        background-color: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
        font-weight: 600;
      }

      .m3-filter-chip.disabled {
        opacity: 0.56;
      }

      .chip-icon {
        --mdc-icon-size: 16px;
      }

      .chip-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .chip-rest {
        font-size: 11.5px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .m3-small-badge {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background-color: var(--md-sys-color-error);
        flex-shrink: 0;
      }

      .m3-text-btn {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--md-sys-color-primary);
        height: 32px;
        padding: 0 8px;
        border-radius: 16px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        margin-left: auto;
        -webkit-tap-highlight-color: transparent;
      }

      .m3-text-btn ha-icon {
        --mdc-icon-size: 18px;
      }

      /* M3 Filled Alert Card */
      .m3-alert-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 14px;
        border-radius: 12px;
        background-color: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
        font-size: 13px;
        font-weight: 500;
      }

      .m3-alert-card ha-icon {
        --mdc-icon-size: 20px;
        flex-shrink: 0;
      }

      .alert-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* M3 Expressive Segmented List Items (2px gap, 16px outer / 4px inner radius) */
      .segmented-list {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .seg-item {
        appearance: none;
        border: none;
        width: 100%;
        text-align: left;
        font-family: inherit;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 14px;
        border-radius: 4px;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        -webkit-tap-highlight-color: transparent;
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-fast);
      }

      .seg-item:active:not(.empty) {
        transform: scale(0.985);
      }

      .seg-item:first-child {
        border-top-left-radius: 16px;
        border-top-right-radius: 16px;
      }

      .seg-item:last-child {
        border-bottom-left-radius: 16px;
        border-bottom-right-radius: 16px;
      }

      .seg-item.highlighted {
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }

      .seg-item.struck,
      .seg-item.past {
        opacity: 0.65;
      }

      .seg-item.empty {
        justify-content: center;
        cursor: default;
        padding: 20px 14px;
        color: var(--md-sys-color-on-surface-variant);
        font-size: 13.5px;
      }

      .line-monogram {
        width: 40px;
        height: 40px;
        border-radius: 20px;
        display: grid;
        place-items: center;
        font-size: 13px;
        font-weight: 700;
        flex-shrink: 0;
      }

      .line-monogram.large {
        width: 48px;
        height: 48px;
        border-radius: 24px;
        font-size: 15px;
      }

      .item-body {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .item-headline {
        font-size: 14.5px;
        font-weight: 600;
        line-height: 20px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .item-supporting {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px;
        font-size: 12.5px;
        color: var(--md-sys-color-on-surface-variant);
        font-variant-numeric: tabular-nums;
      }

      .seg-item.highlighted .item-supporting {
        color: var(--md-sys-color-on-primary-container);
        opacity: 0.88;
      }

      .st-label.on_time {
        color: var(--success-color, var(--md-sys-color-primary));
        font-weight: 600;
      }

      .st-label.early {
        color: var(--warning-color, var(--md-sys-color-tertiary));
        font-weight: 600;
      }

      .st-label.delayed,
      .st-label.cancelled,
      .st-label.not_stopping {
        color: var(--md-sys-color-error);
        font-weight: 600;
      }

      .clock-val.struck {
        text-decoration: line-through;
      }

      .short-turn {
        font-weight: 600;
      }

      .item-trailing {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }

      .eta-val {
        font-size: 20px;
        font-weight: 600;
        line-height: 1.1;
      }

      .eta-unit {
        font-size: 11px;
        opacity: 0.8;
      }

      .struck-icon {
        color: var(--md-sys-color-error);
        --mdc-icon-size: 22px;
      }

      /* Modal Bottom Sheet */
      .transit-sheet {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 12px 20px calc(24px + env(safe-area-inset-bottom, 0px));
        background-color: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface);
      }

      .sheet-handle {
        width: 32px;
        height: 4px;
        border-radius: 2px;
        background-color: var(--md-sys-color-outline-variant);
        align-self: center;
      }

      .sheet-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .sheet-title-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        min-width: 0;
      }

      .sheet-title {
        font-size: 17px;
        font-weight: 600;
      }

      .sheet-subtitle {
        font-size: 12.5px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .m3-icon-btn {
        appearance: none;
        border: none;
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 20px;
        display: grid;
        place-items: center;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        flex-shrink: 0;
        -webkit-tap-highlight-color: transparent;
        transition:
          transform 180ms cubic-bezier(0.2, 0, 0, 1),
          border-radius 220ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3-icon-btn:active {
        transform: scale(0.92);
        border-radius: 12px;
      }

      .header-spacer {
        width: 40px;
      }

      /* Map Canvas inside Bottom Sheet */
      .map-canvas {
        position: relative;
        height: 240px;
        border-radius: 20px;
        overflow: hidden;
        background-color: var(--md-sys-color-surface-container-highest);
      }

      .native-ha-map {
        display: block;
        width: 100%;
        height: 100%;
      }

      .map-stage {
        width: 100%;
        height: 100%;
        transition: transform var(--m3e-spring-spatial-fast);
      }

      .map-svg {
        width: 100%;
        height: 100%;
      }

      .map-fabs {
        position: absolute;
        right: 12px;
        top: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .m3-small-fab {
        appearance: none;
        border: none;
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        -webkit-tap-highlight-color: transparent;
        transition:
          transform 180ms cubic-bezier(0.2, 0, 0, 1),
          background-color 180ms ease;
      }

      .m3-small-fab:active {
        transform: scale(0.92);
      }

      .m3-small-fab.locked {
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }

      .sheet-meta-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .sheet-meta-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 16px;
        background-color: var(--md-sys-color-surface-container-high);
      }

      .meta-text {
        display: flex;
        flex-direction: column;
      }

      .meta-primary {
        font-size: 14px;
        font-weight: 600;
      }

      .meta-secondary {
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant);
      }

      /* Stepper & Departure Detail */
      .stepper-card,
      .dep-detail-card {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 16px;
        border-radius: 20px;
        background-color: var(--md-sys-color-surface-container-high);
      }

      .stepper-leg {
        display: flex;
        gap: 12px;
      }

      .stepper-rail {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 4px 0;
      }

      .rail-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }

      .rail-dot.hollow {
        background: transparent;
        border: 2px solid;
        box-sizing: border-box;
      }

      .rail-line {
        width: 3px;
        flex: 1;
        min-height: 36px;
        margin: 2px 0;
        border-radius: 2px;
      }

      .stepper-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .leg-row {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        font-size: 14px;
        font-weight: 600;
      }

      .leg-clock {
        font-variant-numeric: tabular-nums;
      }

      .leg-badge-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .mini-plate {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 700;
      }

      .mini-plate ha-icon {
        --mdc-icon-size: 14px;
      }

      .rt-tag {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--md-sys-color-primary);
      }

      .transfer-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        align-self: flex-start;
        padding: 4px 12px;
        border-radius: 14px;
        background-color: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface-variant);
        font-size: 12px;
        font-weight: 600;
      }

      .detail-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .detail-eta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
      }

      .detail-eta-val {
        font-size: 26px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .detail-eta-sub {
        font-size: 13px;
        color: var(--md-sys-color-on-surface-variant);
        font-variant-numeric: tabular-nums;
      }

      .detail-note {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 12px;
        background-color: var(--md-sys-color-surface);
        font-size: 13px;
      }

      .detail-note.error {
        background-color: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-transit-card': M3eTransitCard;
  }
}
