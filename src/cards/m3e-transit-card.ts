import { LitElement, html, css, svg, nothing, PropertyValues } from 'lit';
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

interface GtfsStopPoint {
  name: string;
  lat?: number;
  lon?: number;
  time?: string;
  sequence?: number;
}

interface GtfsVehicleFeature {
  id: string;
  label: string;
  line?: string;
  tripId?: string;
  lat: number;
  lon: number;
  bearing?: number;
}

interface GtfsRouteGeo {
  line: string;
  coords: Array<[number, number]>; // [lat, lon]
  stops: GtfsStopPoint[];
}

interface GtfsDepartureRaw {
  trip_id?: string;
  vehicle_id?: string | number;
  vehicle_label?: string | number;
  vehicle?: string | number;
  bus_id?: string | number;
  matricola?: string | number;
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
  departure_datetime?: string;
  departure_time?: string;
  departure_realtime?: string;
  departure_realtime_datetime?: string;
  scheduled_time?: string;
  arrival?: string;
  arrival_time?: string;
  arrival_realtime?: string;
  duration_min?: number;
  delay?: number;
  delay_rt?: number;
  delay_realtime?: number;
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
  stops_count?: number;
  origin_lat?: number;
  origin_lon?: number;
  dest_lat?: number;
  dest_lon?: number;
  stops?: GtfsStopPoint[];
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
  destName?: string;
  originLat?: number;
  originLon?: number;
  destLat?: number;
  destLon?: number;
  stopsCount?: number;
  positionsUrl?: string;
  routeUrl?: string;
}

interface NormalizedDeparture {
  id: string;
  entityId: string;
  tripId?: string;
  vehicleLabel?: string;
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
  deltaMin: number; // positive magnitude in minutes
  signedDeltaMin: number; // negative = early, positive = delayed
  shortTurnStop?: string;
  alertText?: string;
  isRealtime: boolean;
  occupancyLevel: 0 | 1 | 2 | 3;
  stopsCount?: number;
  originLat?: number;
  originLon?: number;
  destLat?: number;
  destLon?: number;
  stops: GtfsStopPoint[];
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
    scheduledClock: string;
    arriveClock: string;
    isRealtime: boolean;
    signedDeltaMin: number;
    vehicleLabel?: string;
    notStopping?: boolean;
    stopsCount?: number;
    stops: GtfsStopPoint[];
    walkMinAfter?: number;
    waitMinAfter?: number;
  }>;
  minutesUntilDepart: number;
  totalDurationMin: number;
  statusKind: 'on_time' | 'early' | 'delayed' | 'scheduled';
  deltaMin: number;
  entityId: string;
}

function cleanAttrStr(raw: unknown): string {
  if (raw === undefined || raw === null) return '';
  const s = String(raw).trim();
  const low = s.toLowerCase();
  if (!s || low === 'none' || low === 'null' || low === 'unknown' || low === 'no info') return '';
  return s;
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

  if (/^\d{4}-\d{2}-\d{2}[T\s]\d{1,2}:\d{2}/.test(s)) {
    const normalized = s.includes('T') ? s : s.replace(' ', 'T');
    const ms = Date.parse(normalized);
    if (!Number.isNaN(ms)) return ms;
  }

  const m = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (m) {
    const target = new Date(nowMs);
    target.setHours(Number(m[1]), Number(m[2]), Number(m[3] || 0), 0);
    const diffMin = (target.getTime() - nowMs) / 60000;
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
  if (val === undefined || val === null || val === '') return undefined;
  const n = Number(val);
  return Number.isFinite(n) && Math.abs(n) > 0.0001 ? n : undefined;
}

// Web Mercator projection helpers for real OSM/CartoDB slippy tile map inside Shadow DOM
const TILE_SIZE = 256;
function latLonToWorldPx(lat: number, lon: number, zoom: number): { x: number; y: number } {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const x = ((lon + 180) / 360) * scale;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const clampedSin = Math.max(-0.9999, Math.min(0.9999, sinLat));
  const y = (0.5 - Math.log((1 + clampedSin) / (1 - clampedSin)) / (4 * Math.PI)) * scale;
  return { x, y };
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

  // Interactive Tile Map state
  @state() private _mapCenterLat = 41.9028;
  @state() private _mapCenterLon = 12.4964;
  @state() private _mapZoom = 13;
  @state() private _mapLocked = false;
  @state() private _liveVehicles: GtfsVehicleFeature[] = [];
  @state() private _routeGeos: GtfsRouteGeo[] = [];

  @query('dialog.m3e-dialog') private _dialogEl?: HTMLDialogElement;
  @query('.m3e-dialog-surface') private _surfaceEl?: HTMLElement;

  private _identityCache = new Map<
    string,
    { line: string; bg: string; fg: string; modeIcon: string }
  >();
  private _clockTimer?: number;
  private _geoTimer?: number;
  private _mapDragActive = false;
  private _mapDragStartX = 0;
  private _mapDragStartY = 0;
  private _mapDragStartCenterWorld = { x: 0, y: 0 };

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
            const attrs = (ent?.attributes ?? {}) as Record<string, unknown>;
            return (
              id.toLowerCase().includes('gtfs') ||
              Array.isArray(attrs.next_departures_lines) ||
              Array.isArray(attrs.next_departures) ||
              attrs.origin_station_stop_name !== undefined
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
    const attrs = (ent?.attributes ?? {}) as Record<string, unknown>;
    const isGtfs =
      Array.isArray(attrs.next_departures_lines) ||
      Array.isArray(attrs.next_departures) ||
      Array.isArray(attrs.departures) ||
      attrs.origin_station_stop_name !== undefined ||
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
    this._geoTimer = window.setInterval(() => {
      void this._fetchGeoJsonFeeds();
    }, 30000);
    void this._fetchGeoJsonFeeds();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._clockTimer) {
      window.clearInterval(this._clockTimer);
      this._clockTimer = undefined;
    }
    if (this._geoTimer) {
      window.clearInterval(this._geoTimer);
      this._geoTimer = undefined;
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
      changedProps.has('_mapCenterLat') ||
      changedProps.has('_mapCenterLon') ||
      changedProps.has('_mapZoom') ||
      changedProps.has('_mapLocked') ||
      changedProps.has('_liveVehicles') ||
      changedProps.has('_routeGeos')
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
    const lang = this.hass ? getLocale(this.hass) : 'it';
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

  private _resolveLineColor(
    line: string,
    entryColor?: string,
    attrColor?: string,
    attrTextColor?: string,
  ): { bg: string; fg: string } {
    const cfgLineColor = this._config?.line_colors?.[line];
    const hexBg =
      normalizeHex(cfgLineColor) || normalizeHex(entryColor) || normalizeHex(attrColor);
    if (hexBg) {
      const fg = normalizeHex(attrTextColor) || contrastText(hexBg);
      return { bg: hexBg, fg };
    }
    return {
      bg: 'var(--md-sys-color-primary-container)',
      fg: 'var(--md-sys-color-on-primary-container)',
    };
  }

  private async _fetchGeoJsonFeeds(): Promise<void> {
    if (!this._config) return;
    const entries = this._normalizeEntries(this._config);
    const posUrls = new Set<string>();
    const routeUrls = new Map<string, string>(); // url -> line hint

    if (this._config.positions_url) posUrls.add(this._config.positions_url);
    if (this._config.route_url) routeUrls.set(this._config.route_url, '');

    for (const entry of entries) {
      const attrs = (this.hass?.states[entry.entity]?.attributes ?? {}) as Record<string, unknown>;
      const lineHint =
        entry.line || cleanAttrStr(attrs.route_route_short_name ?? attrs.route_short_name);
      const pUrl = entry.positions_url || cleanAttrStr(attrs.positions_url);
      const rUrl = entry.route_url || cleanAttrStr(attrs.route_url);
      if (pUrl) posUrls.add(pUrl);
      if (rUrl) routeUrls.set(rUrl, lineHint);
    }

    if (posUrls.size > 0) {
      const vehicles: GtfsVehicleFeature[] = [];
      for (const url of posUrls) {
        try {
          const sep = url.includes('?') ? '&' : '?';
          const res = await fetch(`${url}${sep}_t=${Date.now()}`, { cache: 'no-store' });
          if (!res.ok) continue;
          const json = (await res.json()) as {
            features?: Array<{
              geometry?: { type?: string; coordinates?: number[] };
              properties?: Record<string, unknown>;
            }>;
          };
          for (const f of json.features ?? []) {
            if (f.geometry?.type !== 'Point' || !Array.isArray(f.geometry.coordinates)) continue;
            const [lon, lat] = f.geometry.coordinates;
            if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
            const p = f.properties ?? {};
            const label =
              cleanAttrStr(p.vehicle_label ?? p.label ?? p.vehicle_id ?? p.matricola ?? p.id) ||
              'Bus';
            vehicles.push({
              id: cleanAttrStr(p.id ?? p.vehicle_id ?? label) || `${lat},${lon}`,
              label,
              line: cleanAttrStr(p.route_short_name ?? p.route_id ?? p.route ?? p.line),
              tripId: cleanAttrStr(p.trip_id),
              lat,
              lon,
              bearing: typeof p.bearing === 'number' ? p.bearing : undefined,
            });
          }
        } catch {
          // ignore unreachable optional GeoJSON
        }
      }
      this._liveVehicles = vehicles;
    }

    if (routeUrls.size > 0) {
      const geos: GtfsRouteGeo[] = [];
      for (const [url, lineHint] of routeUrls.entries()) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const json = (await res.json()) as {
            features?: Array<{
              geometry?: { type?: string; coordinates?: unknown };
              properties?: Record<string, unknown>;
            }>;
          };
          const coords: Array<[number, number]> = [];
          const stops: GtfsStopPoint[] = [];
          let detectedLine = lineHint;
          for (const f of json.features ?? []) {
            const p = f.properties ?? {};
            if (!detectedLine) {
              detectedLine = cleanAttrStr(p.route_short_name ?? p.route_id ?? p.line);
            }
            if (f.geometry?.type === 'LineString' && Array.isArray(f.geometry.coordinates)) {
              for (const pt of f.geometry.coordinates as number[][]) {
                if (Array.isArray(pt) && pt.length >= 2) {
                  coords.push([Number(pt[1]), Number(pt[0])]);
                }
              }
            } else if (f.geometry?.type === 'Point' && Array.isArray(f.geometry.coordinates)) {
              const [lon, lat] = f.geometry.coordinates as number[];
              const name = cleanAttrStr(p.stop_name ?? p.name ?? p.title);
              if (name && Number.isFinite(lat) && Number.isFinite(lon)) {
                stops.push({
                  name,
                  lat,
                  lon,
                  sequence: typeof p.stop_sequence === 'number' ? p.stop_sequence : undefined,
                });
              }
            }
          }
          if (coords.length > 0 || stops.length > 0) {
            geos.push({ line: detectedLine, coords, stops });
          }
        } catch {
          // ignore unreachable optional GeoJSON
        }
      }
      this._routeGeos = geos;
    }
  }

  /**
   * Extract normalized GtfsDepartureRaw[] from ANY real vingerha/gtfs2 sensor:
   * 1. Local Stop multi-line sensor (`next_departures_lines` as OBJECT[])
   * 2. Route sensor (`next_departures` string[] paired with `next_departures_realtime`, `next_delays_realtime`,
   *    `next_departures_destination_arrival_times`, `next_departures_trips`, `origin_station_stop_*`, `destination_station_stop_*`)
   * 3. Detailed object arrays (`next_departures_detailed` / `departures`)
   */
  private _extractRawDepartures(ent: HassEntity, fallbackLine: string): GtfsDepartureRaw[] {
    const attrs = ent.attributes as Record<string, unknown>;

    // 1. vingerha/gtfs2 Local Stop multi-line sensor (`next_departures_lines` containing objects)
    if (
      Array.isArray(attrs.next_departures_lines) &&
      attrs.next_departures_lines.length > 0 &&
      typeof attrs.next_departures_lines[0] === 'object' &&
      attrs.next_departures_lines[0] !== null
    ) {
      const stopLat = toFiniteCoord(attrs.latitude);
      const stopLon = toFiniteCoord(attrs.longitude);
      return attrs.next_departures_lines
        .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
        .map((row) => {
          const schedIso = cleanAttrStr(
            row.departure_datetime ?? row.scheduled_time ?? row.departure_time ?? row.departure,
          );
          const rtIso = cleanAttrStr(row.departure_realtime_datetime ?? row.departure_realtime);
          const hasDelayNum =
            typeof row.delay_realtime === 'number' && Number.isFinite(row.delay_realtime);
          const hasRt = Boolean(rtIso || hasDelayNum || row.real_time || row.is_realtime);

          let delaySec: number | undefined;
          if (hasDelayNum) {
            delaySec = row.delay_realtime as number;
          } else if (typeof row.delay_rt === 'number') {
            delaySec = row.delay_rt;
          } else if (typeof row.delay === 'number') {
            delaySec = row.delay;
          } else if (rtIso && schedIso) {
            const rMs = parseTimestampMs(rtIso, this._nowMs);
            const sMs = parseTimestampMs(schedIso, this._nowMs);
            if (rMs !== null && sMs !== null) {
              delaySec = Math.round((rMs - sMs) / 1000);
            }
          }

          return {
            ...(row as GtfsDepartureRaw),
            trip_id: cleanAttrStr(row.trip_id) || undefined,
            vehicle_label:
              cleanAttrStr(
                row.vehicle_label ?? row.vehicle_id ?? row.vehicle ?? row.bus_id ?? row.matricola,
              ) || undefined,
            route_short_name:
              cleanAttrStr(row.route_short_name ?? row.route ?? row.route_id) || fallbackLine,
            departure_time: rtIso || schedIso,
            departure_realtime: rtIso || undefined,
            scheduled_time: schedIso,
            arrival_time:
              cleanAttrStr(row.arrival_realtime ?? row.arrival_time ?? row.arrival) || undefined,
            origin_stop: cleanAttrStr(row.stop_name ?? row.origin_stop ?? attrs.origin_station_stop_name),
            headsign: cleanAttrStr(row.headsign ?? row.trip_headsign ?? row.destination),
            delay_realtime: delaySec,
            real_time: hasRt,
            origin_lat: stopLat,
            origin_lon: stopLon,
          };
        });
    }

    // 2. vingerha/gtfs2 Route Sensor (`next_departures` ISO strings + parallel realtime/delay/arrival/trip arrays)
    const candidateArray =
      (Array.isArray(attrs.next_departures_detailed) && attrs.next_departures_detailed.length > 0
        ? attrs.next_departures_detailed
        : Array.isArray(attrs.next_departures) && attrs.next_departures.length > 0
          ? attrs.next_departures
          : Array.isArray(attrs.departures) && attrs.departures.length > 0
            ? attrs.departures
            : null) as unknown[] | null;

    if (candidateArray) {
      const originName = cleanAttrStr(
        attrs.origin_station_stop_name ?? attrs.origin_stop_name ?? attrs.stop_name,
      );
      const destName = cleanAttrStr(
        attrs.destination_station_stop_name ?? attrs.destination_stop_name,
      );
      const tripHeadsign = cleanAttrStr(attrs.trip_trip_headsign ?? attrs.trip_headsign ?? attrs.headsign);
      // Prefer destination_station_stop_name when distinct from origin (fixes ATAC loop headsign bug!)
      const resolvedDest =
        destName && normalizePlaceName(destName) !== normalizePlaceName(originName)
          ? destName
          : tripHeadsign && normalizePlaceName(tripHeadsign) !== normalizePlaceName(originName)
            ? tripHeadsign
            : destName || tripHeadsign || fallbackLine;

      const originLat = toFiniteCoord(attrs.origin_station_stop_lat ?? attrs.latitude);
      const originLon = toFiniteCoord(attrs.origin_station_stop_lon ?? attrs.longitude);
      const destLat = toFiniteCoord(attrs.destination_station_stop_lat);
      const destLon = toFiniteCoord(attrs.destination_station_stop_lon);

      const origSeq = Number(attrs.origin_stop_sequence);
      const destSeq = Number(attrs.destination_stop_sequence);
      const stopsCount =
        Number.isFinite(origSeq) && Number.isFinite(destSeq) && destSeq > origSeq
          ? destSeq - origSeq
          : undefined;

      const rtArray = Array.isArray(attrs.next_departures_realtime)
        ? (attrs.next_departures_realtime as unknown[])
        : [];
      const delayArray = Array.isArray(attrs.next_delays_realtime)
        ? (attrs.next_delays_realtime as unknown[])
        : [];
      const arrArray = Array.isArray(attrs.next_departures_destination_arrival_times)
        ? (attrs.next_departures_destination_arrival_times as unknown[])
        : [];
      const tripArray = Array.isArray(attrs.next_departures_trips)
        ? (attrs.next_departures_trips as unknown[])
        : [];
      const headsignArray = Array.isArray(attrs.next_departures_headsign)
        ? (attrs.next_departures_headsign as unknown[])
        : [];
      const lineArray = Array.isArray(attrs.next_departures_lines)
        ? (attrs.next_departures_lines as unknown[])
        : [];

      const routeLine =
        cleanAttrStr(attrs.route_route_short_name ?? attrs.route_short_name ?? attrs.route_route_id) ||
        fallbackLine;
      const routeColor = cleanAttrStr(attrs.route_route_color ?? attrs.route_color) || undefined;
      const routeTextColor =
        cleanAttrStr(attrs.route_route_text_color ?? attrs.route_text_color) || undefined;
      const routeType = (attrs.route_route_type ?? attrs.route_type ?? attrs.route_type_name) as
        | number
        | string
        | undefined;

      return candidateArray
        .map((item, idx): GtfsDepartureRaw | null => {
          if (typeof item === 'string') {
            const schedStr = item;
            const rtStr = cleanAttrStr(rtArray[idx]);
            const rawDelay = delayArray[idx];
            const hasDelayNum = typeof rawDelay === 'number' && Number.isFinite(rawDelay);
            const hasRt = Boolean(rtStr || hasDelayNum);

            let delaySec: number | undefined;
            if (hasDelayNum) {
              delaySec = rawDelay as number;
            } else if (rtStr) {
              const rMs = parseTimestampMs(rtStr, this._nowMs);
              const sMs = parseTimestampMs(schedStr, this._nowMs);
              if (rMs !== null && sMs !== null) {
                delaySec = Math.round((rMs - sMs) / 1000);
              }
            }

            // Parse line from "2026-12-03T14:08:00+00:00 (447)" if present
            let itemLine = routeLine;
            const rawLineStr = cleanAttrStr(lineArray[idx]);
            const lineMatch = rawLineStr.match(/\(([^)]+)\)\s*$/);
            if (lineMatch && lineMatch[1]) itemLine = lineMatch[1].trim();

            // Parse headsign from "2026-12-03T14:08:00+00:00 (REBIBBIA (MB))" if destName is missing/equal
            let itemHeadsign = resolvedDest;
            if (!destName || normalizePlaceName(destName) === normalizePlaceName(originName)) {
              const rawHs = cleanAttrStr(headsignArray[idx]);
              const hsMatch = rawHs.match(/\((.+)\)\s*$/);
              if (hsMatch && hsMatch[1] && normalizePlaceName(hsMatch[1]) !== normalizePlaceName(originName)) {
                itemHeadsign = hsMatch[1].trim();
              }
            }

            const arrStr = cleanAttrStr(arrArray[idx]) || (idx === 0 ? cleanAttrStr(attrs.arrival) : '');
            const depMs = parseTimestampMs(rtStr || schedStr, this._nowMs);
            const arrMs = parseTimestampMs(arrStr, this._nowMs);
            const durationMin =
              depMs !== null && arrMs !== null && arrMs > depMs
                ? Math.round((arrMs - depMs) / 60000)
                : undefined;

            const tripId = cleanAttrStr(tripArray[idx]) || (idx === 0 ? cleanAttrStr(attrs.trip_trip_id) : '');

            return {
              trip_id: tripId || undefined,
              route_short_name: itemLine,
              route_color: routeColor,
              route_text_color: routeTextColor,
              route_type: routeType,
              origin_stop: originName,
              headsign: itemHeadsign,
              departure_time: rtStr || schedStr,
              departure_realtime: rtStr || undefined,
              scheduled_time: schedStr,
              arrival_time: arrStr || undefined,
              duration_min: durationMin,
              delay_realtime: delaySec,
              real_time: hasRt,
              stops_count: stopsCount,
              origin_lat: originLat,
              origin_lon: originLon,
              dest_lat: destLat,
              dest_lon: destLon,
            };
          }
          if (item && typeof item === 'object') {
            return item as GtfsDepartureRaw;
          }
          return null;
        })
        .filter((x): x is GtfsDepartureRaw => x !== null);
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

    // Index live vehicles by trip_id for instant matricola enrichment
    const vehicleByTrip = new Map<string, GtfsVehicleFeature>();
    for (const v of this._liveVehicles) {
      if (v.tripId) vehicleByTrip.set(v.tripId, v);
    }

    for (const entry of entries) {
      const ent = this.hass.states[entry.entity];
      const attrs = (ent?.attributes ?? {}) as Record<string, unknown>;
      const cached = this._identityCache.get(entry.entity);

      const isUnavailable = !ent || ent.state === 'unavailable' || ent.state === 'unknown';
      const rawLine =
        entry.line ||
        cleanAttrStr(attrs.route_route_short_name ?? attrs.route_short_name ?? attrs.route_route_id) ||
        cached?.line ||
        cleanAttrStr(attrs.friendly_name).slice(0, 6) ||
        '?';

      const { bg, fg } = this._resolveLineColor(
        rawLine,
        entry.color,
        cleanAttrStr(attrs.route_route_color ?? attrs.route_color),
        cleanAttrStr(attrs.route_route_text_color ?? attrs.route_text_color),
      );

      const modeIcon = getModeIcon(
        (attrs.route_route_type ?? attrs.route_type ?? attrs.route_type_name) as
          | number
          | string
          | undefined,
        cleanAttrStr(attrs.icon) || cached?.modeIcon,
      );

      if (!isUnavailable) {
        this._identityCache.set(entry.entity, { line: rawLine, bg, fg, modeIcon });
      }

      const stopName =
        cleanAttrStr(attrs.origin_station_stop_name ?? attrs.origin_stop_name ?? attrs.stop_name) ||
        undefined;
      const destName =
        cleanAttrStr(attrs.destination_station_stop_name ?? attrs.destination_stop_name) ||
        undefined;
      if (!defaultTitle && stopName) defaultTitle = this._resolvePlaceAlias(stopName);

      // Operator alerts (ignoring "no info" / "None")
      let lineAlertText: string | undefined;
      const rawAlerts = attrs.alerts;
      if (Array.isArray(rawAlerts) && rawAlerts.length) {
        for (const al of rawAlerts) {
          const text =
            typeof al === 'string'
              ? cleanAttrStr(al)
              : cleanAttrStr(
                  (al as { text?: string; header_text?: string })?.text ||
                    (al as { text?: string; header_text?: string })?.header_text,
                );
          if (text) {
            if (!lineAlertText) lineAlertText = text;
            alertSet.add(`${rawLine}: ${text}`);
          }
        }
      }
      for (const k of ['origin_stop_alert', 'destination_stop_alert', 'alert']) {
        const t = cleanAttrStr(attrs[k]);
        if (t) {
          if (!lineAlertText) lineAlertText = t;
          alertSet.add(`${rawLine}: ${t}`);
        }
      }

      const listToParse = isUnavailable ? [] : this._extractRawDepartures(ent, rawLine);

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
        Array.isArray(attrs.next_departures_lines) &&
        attrs.next_departures_lines.length > 0 &&
        typeof attrs.next_departures_lines[0] === 'object';

      const originLat = toFiniteCoord(attrs.origin_station_stop_lat ?? attrs.latitude);
      const originLon = toFiniteCoord(attrs.origin_station_stop_lon ?? attrs.longitude);
      const destLat = toFiniteCoord(attrs.destination_station_stop_lat);
      const destLon = toFiniteCoord(attrs.destination_station_stop_lon);

      const origSeq = Number(attrs.origin_stop_sequence);
      const destSeq = Number(attrs.destination_stop_sequence);
      const stopsCount =
        Number.isFinite(origSeq) && Number.isFinite(destSeq) && destSeq > origSeq
          ? destSeq - origSeq
          : undefined;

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
          destName,
          originLat,
          originLon,
          destLat,
          destLon,
          stopsCount,
          positionsUrl: entry.positions_url || cleanAttrStr(attrs.positions_url) || undefined,
          routeUrl: entry.route_url || cleanAttrStr(attrs.route_url) || undefined,
        });
      }

      if (isUnavailable) continue;

      listToParse.forEach((raw, idx) => {
        if (raw.no_boarding) return;

        const depLine =
          cleanAttrStr(raw.route_short_name ?? raw.route ?? raw.route_id) || rawLine;
        const { bg: depBg, fg: depFg } = this._resolveLineColor(
          depLine,
          entry.color,
          raw.route_color,
          raw.route_text_color,
        );
        const depModeIcon = getModeIcon(
          raw.route_type ?? (attrs.route_route_type as number | string | undefined),
          raw.icon ?? cleanAttrStr(attrs.icon),
        );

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
            destName: raw.headsign || destName,
            originLat: raw.origin_lat ?? originLat,
            originLon: raw.origin_lon ?? originLon,
            destLat: raw.dest_lat ?? destLat,
            destLon: raw.dest_lon ?? destLon,
            positionsUrl: entry.positions_url || cleanAttrStr(attrs.positions_url) || undefined,
            routeUrl: entry.route_url || cleanAttrStr(attrs.route_url) || undefined,
          });
        }

        const depRawStr = raw.departure_realtime || raw.departure_time || raw.departure;
        const depMs = parseTimestampMs(depRawStr, this._nowMs);
        const minutes =
          typeof raw.minutes === 'number' && !Number.isNaN(raw.minutes)
            ? Math.round(raw.minutes)
            : depMs !== null
              ? Math.round((depMs - this._nowMs) / 60000)
              : 0;

        if ((raw.cancelled || raw.not_stopping) && minutes < -5) return;

        // Compute signed delay in minutes (negative = early, positive = delayed)
        let signedDeltaMin = 0;
        let hasDelayInfo = false;
        if (typeof raw.delay_minutes === 'number' && Number.isFinite(raw.delay_minutes)) {
          signedDeltaMin = Math.round(raw.delay_minutes);
          hasDelayInfo = true;
        } else if (typeof raw.delay_realtime === 'number' && Number.isFinite(raw.delay_realtime)) {
          signedDeltaMin = Math.round(raw.delay_realtime / 60);
          hasDelayInfo = true;
        } else if (typeof raw.delay_rt === 'number' && Number.isFinite(raw.delay_rt)) {
          signedDeltaMin =
            Math.abs(raw.delay_rt) > 60 ? Math.round(raw.delay_rt / 60) : Math.round(raw.delay_rt);
          hasDelayInfo = true;
        } else if (typeof raw.delay === 'number' && Number.isFinite(raw.delay)) {
          signedDeltaMin =
            Math.abs(raw.delay) > 60 ? Math.round(raw.delay / 60) : Math.round(raw.delay);
          hasDelayInfo = true;
        }

        const isRealtime = Boolean(
          raw.real_time || raw.is_realtime || raw.departure_realtime || hasDelayInfo,
        );
        if (isRealtime) hasRealtime = true;

        let statusKind: NormalizedDeparture['statusKind'] = 'scheduled';
        if (raw.cancelled) statusKind = 'cancelled';
        else if (raw.not_stopping) statusKind = 'not_stopping';
        else if (isRealtime && signedDeltaMin > 0) statusKind = 'delayed';
        else if (isRealtime && signedDeltaMin < 0) statusKind = 'early';
        else if (isRealtime) statusKind = 'on_time';

        const firstRawAlert = raw.alerts?.[0];
        const depAlert =
          typeof firstRawAlert === 'string'
            ? cleanAttrStr(firstRawAlert)
            : cleanAttrStr(firstRawAlert?.text || firstRawAlert?.header_text);
        if (depAlert) alertSet.add(`${depLine}: ${depAlert}`);

        const departClock = formatClock(depRawStr);
        const schedClock = formatClock(raw.scheduled_time || raw.departure_time || raw.departure);
        const arrClock = raw.no_alighting
          ? undefined
          : formatClock(raw.arrival_realtime || raw.arrival_time || raw.arrival);

        const originLabel = this._resolvePlaceAlias(
          raw.origin_stop || raw.stop_name || stopName || '',
        );
        const headsignLabel =
          raw.headsign ||
          raw.trip_headsign ||
          raw.destination_stop ||
          raw.destination_stop_name ||
          raw.destination ||
          destName ||
          depLine;

        const liveVeh = raw.trip_id ? vehicleByTrip.get(raw.trip_id) : undefined;
        const vehicleLabel =
          cleanAttrStr(
            liveVeh?.label ??
              raw.vehicle_label ??
              raw.vehicle_id ??
              raw.vehicle ??
              raw.bus_id ??
              raw.matricola,
          ) || undefined;

        // Build stops list from raw.stops, route GeoJSON, or origin → destination
        const routeGeo = this._routeGeos.find((g) => g.line === depLine);
        const stops: GtfsStopPoint[] =
          Array.isArray(raw.stops) && raw.stops.length > 0
            ? raw.stops
            : routeGeo && routeGeo.stops.length > 0
              ? routeGeo.stops
              : [
                  ...(originLabel
                    ? [
                        {
                          name: originLabel,
                          time: departClock,
                          lat: raw.origin_lat ?? originLat,
                          lon: raw.origin_lon ?? originLon,
                        },
                      ]
                    : []),
                  ...(headsignLabel &&
                  normalizePlaceName(headsignLabel) !== normalizePlaceName(originLabel)
                    ? [
                        {
                          name: headsignLabel,
                          time: arrClock,
                          lat: raw.dest_lat ?? destLat,
                          lon: raw.dest_lon ?? destLon,
                        },
                      ]
                    : []),
                ];

        departures.push({
          id: `${entry.entity}-${depLine}-${idx}-${departClock || minutes}`,
          entityId: entry.entity,
          tripId: raw.trip_id,
          vehicleLabel,
          line: depLine,
          lineBg: depBg,
          lineFg: depFg,
          modeIcon: depModeIcon,
          origin: originLabel,
          headsign: headsignLabel,
          minutes,
          departureClock: departClock,
          scheduledClock: schedClock,
          arrivalClock: arrClock,
          durationMin: raw.duration_min,
          statusKind,
          deltaMin: Math.abs(signedDeltaMin),
          signedDeltaMin,
          shortTurnStop: raw.short_turn_stop,
          alertText: depAlert || undefined,
          isRealtime,
          occupancyLevel: parseOccupancy(raw.occupancy_status),
          stopsCount: raw.stops_count ?? stopsCount,
          originLat: raw.origin_lat ?? originLat,
          originLon: raw.origin_lon ?? originLon,
          destLat: raw.dest_lat ?? destLat,
          destLon: raw.dest_lon ?? destLon,
          stops,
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
          const fromLabel = d.origin || (this._isItalian() ? 'Fermata' : 'Origin');
          const sameEndpoint =
            normalizePlaceName(fromLabel) === normalizePlaceName(d.headsign);
          const toLabel = sameEndpoint
            ? `${d.headsign} (${this._isItalian() ? 'Capolinea' : 'Terminus'})`
            : d.headsign;
          journeys.push({
            id: `direct-${d.id}`,
            name: d.headsign,
            from: fromLabel,
            to: toLabel,
            legs: [
              {
                line: d.line,
                lineBg: d.lineBg,
                lineFg: d.lineFg,
                modeIcon: d.modeIcon,
                fromStop: fromLabel,
                toStop: d.shortTurnStop || toLabel,
                departClock: d.departureClock,
                scheduledClock: d.scheduledClock,
                arriveClock: d.arrivalClock || '',
                isRealtime: d.isRealtime,
                signedDeltaMin: d.signedDeltaMin,
                vehicleLabel: d.vehicleLabel,
                notStopping: d.statusKind === 'not_stopping',
                stopsCount: d.stopsCount,
                stops: d.stops,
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
          (!normFrom || normalizePlaceName(d.origin).includes(normFrom) || normFrom.includes(normalizePlaceName(d.origin))),
      );

      for (const leg1 of firstLegs) {
        const leg1Dest = normalizePlaceName(this._resolvePlaceAlias(leg1.headsign));
        if (leg1Dest === normTo || leg1Dest.includes(normTo) || normTo.includes(leg1Dest)) {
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
                scheduledClock: leg1.scheduledClock,
                arriveClock: leg1.arrivalClock || '',
                isRealtime: leg1.isRealtime,
                signedDeltaMin: leg1.signedDeltaMin,
                vehicleLabel: leg1.vehicleLabel,
                stopsCount: leg1.stopsCount,
                stops: leg1.stops,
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
            (normalizePlaceName(this._resolvePlaceAlias(d.headsign)) === normTo ||
              normalizePlaceName(this._resolvePlaceAlias(d.headsign)).includes(normTo)) &&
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
                scheduledClock: leg1.scheduledClock,
                arriveClock: leg1.arrivalClock || '',
                isRealtime: leg1.isRealtime,
                signedDeltaMin: leg1.signedDeltaMin,
                vehicleLabel: leg1.vehicleLabel,
                stopsCount: leg1.stopsCount,
                stops: leg1.stops,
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
                scheduledClock: connecting.scheduledClock,
                arriveClock: connecting.arrivalClock || '',
                isRealtime: connecting.isRealtime,
                signedDeltaMin: connecting.signedDeltaMin,
                vehicleLabel: connecting.vehicleLabel,
                stopsCount: connecting.stopsCount,
                stops: connecting.stops,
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

  private _fitMapToPoints(lineMetas: TransitLineMeta[]): void {
    const pts: Array<[number, number]> = [];
    for (const m of lineMetas) {
      if (m.originLat !== undefined && m.originLon !== undefined) pts.push([m.originLat, m.originLon]);
      if (m.destLat !== undefined && m.destLon !== undefined) pts.push([m.destLat, m.destLon]);
    }
    for (const v of this._liveVehicles) {
      pts.push([v.lat, v.lon]);
    }
    for (const g of this._routeGeos) {
      for (const c of g.coords) pts.push(c);
      for (const s of g.stops) {
        if (s.lat !== undefined && s.lon !== undefined) pts.push([s.lat, s.lon]);
      }
    }
    if (pts.length === 0) return;

    let minLat = Infinity;
    let maxLat = -Infinity;
    let minLon = Infinity;
    let maxLon = -Infinity;
    for (const [lat, lon] of pts) {
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
      if (lon < minLon) minLon = lon;
      if (lon > maxLon) maxLon = lon;
    }

    this._mapCenterLat = (minLat + maxLat) / 2;
    this._mapCenterLon = (minLon + maxLon) / 2;

    const spanLat = Math.max(0.004, maxLat - minLat);
    const spanLon = Math.max(0.004, maxLon - minLon);
    const maxSpan = Math.max(spanLat, spanLon * 0.75);
    const estZoom = Math.floor(Math.log2(0.45 / maxSpan)) + 9;
    this._mapZoom = Math.max(11, Math.min(16, estZoom));
  }

  private async _openSheet(
    mode: 'departure' | 'journey' | 'map',
    dep?: NormalizedDeparture,
    journey?: NormalizedJourney,
    lineMetas?: TransitLineMeta[],
  ): Promise<void> {
    if (this._popupOpen && this._dialogEl) {
      if (this._dialogEl.open && this._dialogEl.matches(':modal')) return;
      this._popupOpen = false;
    }
    this._sheetMode = mode;
    this._activeDep = dep ?? null;
    this._activeJourney = journey ?? null;
    if (mode === 'map' && lineMetas) {
      this._fitMapToPoints(lineMetas);
      void this._fetchGeoJsonFeeds();
    }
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

  private _onMapPointerDown = (e: PointerEvent): void => {
    if (this._mapLocked) return;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    this._mapDragActive = true;
    this._mapDragStartX = e.clientX;
    this._mapDragStartY = e.clientY;
    this._mapDragStartCenterWorld = latLonToWorldPx(
      this._mapCenterLat,
      this._mapCenterLon,
      this._mapZoom,
    );
  };

  private _onMapPointerMove = (e: PointerEvent): void => {
    if (!this._mapDragActive || this._mapLocked) return;
    const dx = e.clientX - this._mapDragStartX;
    const dy = e.clientY - this._mapDragStartY;
    const scale = TILE_SIZE * Math.pow(2, this._mapZoom);
    const nx = this._mapDragStartCenterWorld.x - dx;
    const ny = this._mapDragStartCenterWorld.y - dy;
    const lon = (nx / scale) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * ny) / scale;
    const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    this._mapCenterLat = Math.max(-85, Math.min(85, lat));
    this._mapCenterLon = Math.max(-180, Math.min(180, lon));
  };

  private _onMapPointerUp = (e: PointerEvent): void => {
    if (!this._mapDragActive) return;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    this._mapDragActive = false;
  };

  private _handlePointerDown = (e: PointerEvent): void => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, [role="button"]')) return;
    this._pressed = true;
  };

  private _handlePointerRelease = (): void => {
    if (this._pressed) this._pressed = false;
  };

  private _renderInteractiveTileMap(lineMetas: TransitLineMeta[]) {
    const W = 380;
    const H = 260;
    const z = this._mapZoom;
    const centerWorld = latLonToWorldPx(this._mapCenterLat, this._mapCenterLon, z);
    const originX = centerWorld.x - W / 2;
    const originY = centerWorld.y - H / 2;

    const minTileX = Math.floor(originX / TILE_SIZE);
    const maxTileX = Math.floor((originX + W) / TILE_SIZE);
    const minTileY = Math.floor(originY / TILE_SIZE);
    const maxTileY = Math.floor((originY + H) / TILE_SIZE);
    const maxIndex = Math.pow(2, z);
    const isDark = this.hass?.themes?.darkMode !== false;
    const tileStyle = isDark ? 'dark_all' : 'rastertiles/voyager';

    const tiles: Array<{ url: string; left: number; top: number }> = [];
    for (let tx = minTileX; tx <= maxTileX; tx++) {
      for (let ty = minTileY; ty <= maxTileY; ty++) {
        if (ty < 0 || ty >= maxIndex) continue;
        const wrappedX = ((tx % maxIndex) + maxIndex) % maxIndex;
        const sub = ['a', 'b', 'c', 'd'][(wrappedX + ty) & 3];
        tiles.push({
          url: `https://${sub}.basemaps.cartocdn.com/${tileStyle}/${z}/${wrappedX}/${ty}@2x.png`,
          left: tx * TILE_SIZE - originX,
          top: ty * TILE_SIZE - originY,
        });
      }
    }

    const project = (lat: number, lon: number) => {
      const p = latLonToWorldPx(lat, lon, z);
      return { x: p.x - originX, y: p.y - originY };
    };

    return html`
      <div
        class="map-canvas ${this._mapLocked ? 'is-locked' : ''}"
        @pointerdown=${this._onMapPointerDown}
        @pointermove=${this._onMapPointerMove}
        @pointerup=${this._onMapPointerUp}
        @pointercancel=${this._onMapPointerUp}
      >
        <div class="tile-layer" aria-hidden="true">
          ${tiles.map(
            (t) => html`
              <img
                class="map-tile"
                src=${t.url}
                alt=""
                draggable="false"
                style=${styleMap({
                  left: `${t.left}px`,
                  top: `${t.top}px`,
                })}
              />
            `,
          )}
        </div>

        <!-- SVG Route Polylines & Dotted Stops Overlay -->
        <svg class="map-overlay-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
          ${lineMetas.map((meta) => {
            const strokeColor = meta.bg.startsWith('#') ? meta.bg : 'var(--md-sys-color-primary)';
            const geo = this._routeGeos.find((g) => g.line === meta.line);

            // Route polyline (real GeoJSON coords or smooth path between origin & destination)
            let pathD = '';
            const dots: Array<{ x: number; y: number; name?: string; major?: boolean }> = [];

            if (geo && geo.coords.length >= 2) {
              const pts = geo.coords.map(([lat, lon]) => project(lat, lon));
              pathD = pts
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
                .join(' ');
              for (const st of geo.stops) {
                if (st.lat !== undefined && st.lon !== undefined) {
                  const sp = project(st.lat, st.lon);
                  dots.push({ x: sp.x, y: sp.y, name: st.name });
                }
              }
            } else if (meta.originLat !== undefined && meta.originLon !== undefined) {
              const p1 = project(meta.originLat, meta.originLon);
              dots.push({ x: p1.x, y: p1.y, name: meta.stopName, major: true });
              if (meta.destLat !== undefined && meta.destLon !== undefined) {
                const p2 = project(meta.destLat, meta.destLon);
                const mx = (p1.x + p2.x) / 2;
                const my = (p1.y + p2.y) / 2 - 14;
                pathD = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
                // Interpolated dotted stops along route when intermediate GeoJSON isn't provided
                const steps = Math.min(8, Math.max(3, Math.round((meta.stopsCount ?? 5) / 4)));
                for (let k = 1; k < steps; k++) {
                  const t = k / steps;
                  const ix = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * mx + t * t * p2.x;
                  const iy = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * my + t * t * p2.y;
                  dots.push({ x: ix, y: iy });
                }
                dots.push({ x: p2.x, y: p2.y, name: meta.destName, major: true });
              }
            }

            return svg`
              ${pathD
                ? svg`
                    <path
                      d=${pathD}
                      fill="none"
                      stroke=${strokeColor}
                      stroke-width="4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-dasharray=${meta.restingLabel ? '6 6' : 'none'}
                      opacity="0.92"
                    />
                  `
                : nothing}
              ${dots.map((d) =>
                d.major
                  ? svg`
                      <circle cx=${d.x.toFixed(1)} cy=${d.y.toFixed(1)} r="7" fill="var(--md-sys-color-surface)" stroke=${strokeColor} stroke-width="3" />
                    `
                  : svg`
                      <circle cx=${d.x.toFixed(1)} cy=${d.y.toFixed(1)} r="3.5" fill="var(--md-sys-color-surface)" stroke=${strokeColor} stroke-width="2" />
                    `,
              )}
            `;
          })}

          <!-- Live Vehicle Markers from positions_url GeoJSON -->
          ${this._liveVehicles.map((v) => {
            const vp = project(v.lat, v.lon);
            const meta = lineMetas.find((m) => m.line === v.line);
            const bg = meta?.bg.startsWith('#') ? meta.bg : 'var(--md-sys-color-primary)';
            return svg`
              <g transform="translate(${vp.x.toFixed(1)}, ${vp.y.toFixed(1)})">
                <circle r="11" fill=${bg} stroke="var(--md-sys-color-surface)" stroke-width="2.5" />
                <text y="3.5" text-anchor="middle" fill=${meta?.fg || '#fff'} font-size="8.5" font-weight="700">${v.line || '•'}</text>
              </g>
            `;
          })}
        </svg>

        <!-- M3 Small FAB Controls -->
        <div class="map-fabs" @pointerdown=${(e: Event) => e.stopPropagation()}>
          <button
            type="button"
            class="m3-small-fab"
            aria-label="Zoom in"
            @click=${() => {
              this._mapZoom = Math.min(17, this._mapZoom + 1);
            }}
          >
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
          <button
            type="button"
            class="m3-small-fab"
            aria-label="Zoom out"
            @click=${() => {
              this._mapZoom = Math.max(10, this._mapZoom - 1);
            }}
          >
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <button
            type="button"
            class="m3-small-fab"
            aria-label="Center map"
            @click=${() => this._fitMapToPoints(lineMetas)}
          >
            <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
          </button>
          <button
            type="button"
            class=${classMap({ 'm3-small-fab': true, locked: this._mapLocked })}
            aria-label=${this._isItalian() ? 'Blocca vista' : 'Lock view'}
            @click=${() => {
              this._mapLocked = !this._mapLocked;
            }}
          >
            <ha-icon icon=${this._mapLocked ? 'mdi:lock' : 'mdi:lock-open-outline'}></ha-icon>
          </button>
        </div>
      </div>
    `;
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
        ? `${lineMetas.length} ${it ? 'linee monitorate' : 'tracked lines'}${
            this._liveVehicles.length
              ? ` · ${this._liveVehicles.length} ${it ? 'mezzi live' : 'live vehicles'}`
              : ''
          }`
        : this._sheetMode === 'journey' && journey
          ? `${journey.legs.length > 1 ? `${journey.legs.length - 1} ${it ? 'cambio' : 'transfer'}` : it ? 'Diretto' : 'Direct'}${journey.totalDurationMin ? ` · ${journey.totalDurationMin} min` : ''}`
          : dep
            ? `${it ? 'Linea' : 'Line'} ${dep.line}${dep.vehicleLabel ? ` · #${dep.vehicleLabel}` : dep.tripId ? ` · #${dep.tripId}` : ''}`
            : '';

    const moreInfoEntity = dep?.entityId || journey?.entityId || lineMetas[0]?.entityId;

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

          <!-- Interactive Slippy Tile Map Pane -->
          ${this._sheetMode === 'map'
            ? html`
                ${this._renderInteractiveTileMap(lineMetas)}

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
                          <span class="meta-primary">
                            ${m.stopName || m.entityId}${m.destName && m.destName !== m.stopName ? ` → ${m.destName}` : ''}
                          </span>
                          <span class="meta-secondary">
                            ${m.quietSource
                              ? it
                                ? 'Sorgente silenziosa'
                                : 'Quiet source'
                              : m.restingLabel ||
                                (m.stopsCount
                                  ? `${m.stopsCount} ${it ? 'fermate' : 'stops'}`
                                  : it
                                    ? 'Feed attivo'
                                    : 'Feed active')}
                          </span>
                        </div>
                      </div>
                    `,
                  )}
                </div>
              `
            : nothing}

          <!-- Journey Stepper Timeline with Stops -->
          ${this._sheetMode === 'journey' && journey
            ? html`
                <div class="stepper-card">
                  ${journey.legs.map((leg, i) => {
                    const railColor = leg.lineBg.startsWith('#')
                      ? leg.lineBg
                      : 'var(--md-sys-color-primary)';
                    return html`
                      <div class="stepper-leg">
                        <div class="stepper-rail">
                          <span
                            class="rail-dot"
                            style=${styleMap({ backgroundColor: railColor })}
                          ></span>
                          <span
                            class="rail-line"
                            style=${styleMap({ backgroundColor: railColor })}
                          ></span>
                          <span
                            class="rail-dot hollow"
                            style=${styleMap({ borderColor: railColor })}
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
                              : html`<span class="sched-tag">${it ? 'Programmato' : 'Scheduled'}</span>`}
                            ${leg.stopsCount
                              ? html`<span class="stops-count-tag">
                                  · ${leg.stopsCount} ${it ? 'fermate' : 'stops'}
                                </span>`
                              : nothing}
                          </div>

                          ${leg.stops.length > 2
                            ? html`
                                <div class="intermediate-stops">
                                  ${leg.stops.slice(1, -1).slice(0, 6).map(
                                    (st) => html`
                                      <div class="inter-stop-row">
                                        <span
                                          class="inter-dot"
                                          style=${styleMap({ borderColor: railColor })}
                                        ></span>
                                        <span class="inter-name">${st.name}</span>
                                        ${st.time ? html`<span class="inter-time">${st.time}</span>` : nothing}
                                      </div>
                                    `,
                                  )}
                                  ${leg.stops.length - 2 > 6
                                    ? html`<span class="inter-more">
                                        +${leg.stops.length - 8} ${it ? 'altre fermate' : 'more stops'}
                                      </span>`
                                    : nothing}
                                </div>
                              `
                            : nothing}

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
                    `;
                  })}
                </div>
              `
            : nothing}

          <!-- Single Departure Detail + Route Stops Timeline -->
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
                        ${dep.signedDeltaMin !== 0 && dep.scheduledClock && dep.scheduledClock !== dep.departureClock
                          ? html` · <span class="clock-val struck">${dep.scheduledClock}</span>`
                          : nothing}
                      </span>
                    </div>
                  </div>

                  <!-- Vertical Stops Timeline (colored with line color) -->
                  ${dep.stops.length > 0
                    ? html`
                        <div class="dep-stops-list">
                          ${dep.stops.map((st, sIdx) => {
                            const dotColor = dep.lineBg.startsWith('#')
                              ? dep.lineBg
                              : 'var(--md-sys-color-primary)';
                            const isEnd = sIdx === dep.stops.length - 1;
                            return html`
                              <div class="dep-stop-row">
                                <div class="dep-stop-rail">
                                  ${sIdx > 0
                                    ? html`<span
                                        class="dep-rail-seg"
                                        style=${styleMap({ backgroundColor: dotColor })}
                                      ></span>`
                                    : html`<span class="dep-rail-seg is-spacer"></span>`}
                                  <span
                                    class="dep-rail-dot ${isEnd ? 'is-hollow' : ''}"
                                    style=${styleMap(
                                      isEnd
                                        ? { borderColor: dotColor }
                                        : { backgroundColor: dotColor },
                                    )}
                                  ></span>
                                  ${!isEnd
                                    ? html`<span
                                        class="dep-rail-seg"
                                        style=${styleMap({ backgroundColor: dotColor })}
                                      ></span>`
                                    : html`<span class="dep-rail-seg is-spacer"></span>`}
                                </div>
                                <span class="dep-stop-name">${st.name}</span>
                                ${st.time ? html`<span class="dep-stop-time">${st.time}</span>` : nothing}
                              </div>
                            `;
                          })}
                          ${dep.stopsCount && dep.stops.length <= 2
                            ? html`<div class="stops-count-hint">
                                ${dep.stopsCount} ${it ? 'fermate lungo il percorso' : 'stops along route'}
                              </div>`
                            : nothing}
                        </div>
                      `
                    : nothing}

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
                  @click=${() => this._openSheet('map', undefined, undefined, lineMetas)}
                >
                  <ha-icon icon="mdi:map-outline"></ha-icon>
                  <span>${it ? 'Mappa' : 'Map'}</span>
                </button>
              `
            : nothing}
        </div>

        <!-- Official M3 Outlined Segmented Button (Linee | Viaggi) -->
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
            <span class="seg-check-wrap ${this._viewMode === 'lines' ? 'is-shown' : ''}">
              <ha-icon class="seg-check" icon="mdi:check"></ha-icon>
            </span>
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
            <span class="seg-check-wrap ${this._viewMode === 'journeys' ? 'is-shown' : ''}">
              <ha-icon class="seg-check" icon="mdi:check"></ha-icon>
            </span>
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
                        class="m3-text-btn ${this._showPrevious ? 'is-expanded' : ''}"
                        @click=${() => {
                          this._showPrevious = !this._showPrevious;
                        }}
                      >
                        <ha-icon class="toggle-chevron" icon="mdi:chevron-down"></ha-icon>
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
                        <span class="chip-check-wrap ${selected ? 'is-shown' : ''}">
                          <ha-icon class="chip-icon" icon="mdi:check"></ha-icon>
                        </span>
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
                                ? `-${dep.deltaMin} min`
                                : dep.statusKind === 'delayed'
                                  ? `+${dep.deltaMin} min`
                                  : it
                                    ? 'Programmato'
                                    : 'Scheduled';

                      const matricolaBadge = dep.vehicleLabel
                        ? `#${dep.vehicleLabel}`
                        : dep.tripId
                          ? `#${dep.tripId}`
                          : '';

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
                              ${dep.signedDeltaMin !== 0 &&
                              dep.scheduledClock &&
                              dep.scheduledClock !== dep.departureClock &&
                              !isStruck
                                ? html`<span class="clock-val struck">(${dep.scheduledClock})</span>`
                                : nothing}
                              ${this._config?.show_duration && dep.arrivalClock && !isStruck
                                ? html`<span>→ ${dep.arrivalClock}</span>`
                                : nothing}
                              ${matricolaBadge
                                ? html`<span class="matricola-chip">${matricolaBadge}</span>`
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
        background-color: transparent;
        overflow: hidden;
        box-sizing: border-box;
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
        cursor: pointer;
        padding: 0 12px;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color 200ms cubic-bezier(0.2, 0, 0, 1),
          color 180ms cubic-bezier(0.2, 0, 0, 1);
      }

      .seg-segment + .seg-segment {
        border-left: 1px solid var(--md-sys-color-outline);
      }

      .seg-segment.selected {
        background-color: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
        font-weight: 600;
      }

      .seg-check-wrap {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 0;
        opacity: 0;
        margin-right: 0;
        overflow: hidden;
        transform: scale(0.5);
        transition:
          width 200ms cubic-bezier(0.2, 0, 0, 1),
          margin-right 200ms cubic-bezier(0.2, 0, 0, 1),
          opacity 160ms ease,
          transform 200ms cubic-bezier(0.2, 0, 0, 1);
      }

      .seg-check-wrap.is-shown {
        width: 18px;
        margin-right: 8px;
        opacity: 1;
        transform: scale(1);
      }

      .seg-check {
        --mdc-icon-size: 18px;
      }

      /* Official M3 Filter Chips (8px radius, smooth elevation/container & checkmark transition) */
      .chips-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      .m3-filter-chip {
        position: relative;
        appearance: none;
        border: 1px solid var(--md-sys-color-outline);
        background-color: transparent;
        color: var(--md-sys-color-on-surface-variant);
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
          background-color 200ms cubic-bezier(0.2, 0, 0, 1),
          border-color 180ms cubic-bezier(0.2, 0, 0, 1),
          color 180ms cubic-bezier(0.2, 0, 0, 1),
          padding 200ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3-filter-chip:hover {
        background-color: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent);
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

      .chip-check-wrap {
        display: inline-flex;
        align-items: center;
        width: 0;
        opacity: 0;
        margin-right: 0;
        overflow: hidden;
        transform: scale(0.5);
        transition:
          width 200ms cubic-bezier(0.2, 0, 0, 1),
          margin-right 200ms cubic-bezier(0.2, 0, 0, 1),
          opacity 160ms ease,
          transform 200ms cubic-bezier(0.2, 0, 0, 1);
      }

      .chip-check-wrap.is-shown {
        width: 16px;
        margin-right: 4px;
        opacity: 1;
        transform: scale(1);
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
        padding: 0 10px;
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
        transition: background-color 180ms ease;
      }

      .m3-text-btn.is-expanded {
        background-color: color-mix(in srgb, var(--md-sys-color-primary) 12%, transparent);
      }

      .toggle-chevron {
        --mdc-icon-size: 18px;
        transition: transform 240ms cubic-bezier(0.2, 0, 0, 1);
      }

      .m3-text-btn.is-expanded .toggle-chevron {
        transform: rotate(180deg);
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

      /* M3 Expressive Segmented List Items */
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
        opacity: 0.9;
      }

      .st-label.on_time {
        color: var(--success-color, #4caf50);
        font-weight: 600;
      }

      .st-label.early {
        color: var(--info-color, #64b5f6);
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
        opacity: 0.7;
      }

      .matricola-chip {
        padding: 1px 6px;
        border-radius: 6px;
        font-size: 10.5px;
        font-weight: 600;
        background-color: color-mix(in srgb, currentColor 12%, transparent);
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
        font-size: 16.5px;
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

      /* Interactive Slippy Tile Map Canvas */
      .map-canvas {
        position: relative;
        width: 100%;
        height: 260px;
        border-radius: 20px;
        overflow: hidden;
        background-color: var(--md-sys-color-surface-container-highest);
        touch-action: none;
        user-select: none;
        cursor: grab;
      }

      .map-canvas:active:not(.is-locked) {
        cursor: grabbing;
      }

      .map-canvas.is-locked {
        cursor: default;
      }

      .tile-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .map-tile {
        position: absolute;
        width: 256px;
        height: 256px;
        display: block;
        pointer-events: none;
      }

      .map-overlay-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
      }

      .map-fabs {
        position: absolute;
        right: 12px;
        top: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        z-index: 4;
      }

      .m3-small-fab {
        appearance: none;
        border: none;
        cursor: pointer;
        width: 36px;
        height: 36px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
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
        gap: 8px;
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
        min-width: 0;
      }

      .meta-primary {
        font-size: 13.5px;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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
        flex-wrap: wrap;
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
        color: var(--success-color, var(--md-sys-color-primary));
      }

      .sched-tag,
      .stops-count-tag {
        font-size: 11.5px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .intermediate-stops {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 4px 0;
      }

      .inter-stop-row {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .inter-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        border: 1.5px solid;
        flex-shrink: 0;
      }

      .inter-name {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .inter-time {
        font-variant-numeric: tabular-nums;
      }

      .inter-more {
        font-size: 11.5px;
        color: var(--md-sys-color-on-surface-variant);
        padding-left: 14px;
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

      .dep-stops-list {
        display: flex;
        flex-direction: column;
        padding-top: 4px;
      }

      .dep-stop-row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 36px;
      }

      .dep-stop-rail {
        display: flex;
        flex-direction: column;
        align-items: center;
        align-self: stretch;
        width: 14px;
      }

      .dep-rail-seg {
        width: 2.5px;
        flex: 1;
      }

      .dep-rail-seg.is-spacer {
        background: transparent !important;
      }

      .dep-rail-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .dep-rail-dot.is-hollow {
        background: transparent;
        border: 2px solid;
        box-sizing: border-box;
      }

      .dep-stop-name {
        flex: 1;
        font-size: 13.5px;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .dep-stop-time {
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface-variant);
      }

      .stops-count-hint {
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant);
        padding: 4px 0 0 24px;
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
