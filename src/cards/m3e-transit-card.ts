import { LitElement, html, css, nothing, PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import type { HassEntity, HomeAssistant, M3ETransitCardConfig } from '../types/home-assistant';
import { m3eBaseStyles, m3eDialogStyles } from '../styles/m3e-tokens';
import { openModalDialog, closeModalDialog, forceCloseDialog } from '../utils/dialog-motion';
import { guardDialogTouchMove } from '../utils/scroll-lock';
import { getLocale } from '../utils/i18n';
import '../editors/m3e-transit-card-editor';

interface GtfsDepartureRaw {
  route_short_name?: string;
  route_id?: string;
  route?: string;
  route_color?: string;
  route_text_color?: string;
  route_type?: number | string;
  headsign?: string;
  trip_headsign?: string;
  destination?: string;
  destination_stop_name?: string;
  departure_time?: string;
  arrival_time?: string;
  scheduled_time?: string;
  delay?: number;
  delay_rt?: number;
  delay_minutes?: number;
  minutes?: number;
  real_time?: boolean;
  is_realtime?: boolean;
  occupancy_status?: string | number;
  trip_id?: string;
  latitude?: number | string;
  longitude?: number | string;
  location_source?: string;
}

interface NormalizedDeparture {
  id: string;
  entityId: string;
  line: string;
  lineBg: string;
  lineFg: string;
  modeIcon: string;
  headsign: string;
  minutes: number;
  scheduledLabel: string;
  statusKind: 'on_time' | 'early' | 'delayed' | 'scheduled' | 'live';
  deltaMin: number;
  occupancyLevel: 0 | 1 | 2 | 3;
  tripId?: string;
  lat?: number;
  lon?: number;
  locationSource?: string;
}

function normalizeHexColor(raw?: string): string | undefined {
  if (!raw) return undefined;
  const clean = raw.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) return `#${clean}`;
  return undefined;
}

function getContrastText(hexBg: string): string {
  const clean = hexBg.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 150 ? '#111315' : '#FFFFFF';
}

function getModeIcon(routeType?: number | string): string {
  if (typeof routeType === 'string') {
    const s = routeType.trim().toLowerCase();
    if (s.includes('tram') || s.includes('light')) return 'mdi:tram';
    if (s.includes('subway') || s.includes('metro')) return 'mdi:subway-variant';
    if (s.includes('rail') || s.includes('train')) return 'mdi:train';
    if (s.includes('ferry') || s.includes('boat')) return 'mdi:ferry';
    return 'mdi:bus';
  }
  switch (routeType) {
    case 0:
      return 'mdi:tram';
    case 1:
      return 'mdi:subway-variant';
    case 2:
      return 'mdi:train';
    case 4:
      return 'mdi:ferry';
    default:
      return 'mdi:bus';
  }
}

function cleanStopTitle(raw: string): string {
  return raw
    .replace(/\s*arrival\s*\d+\s*$/i, '')
    .replace(/\s*next\s*departure\s*$/i, '')
    .trim() || raw;
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function parseMinutesFromNow(
  dep: GtfsDepartureRaw,
  nowMs: number,
): { minutes: number; scheduledLabel: string } {
  let scheduledLabel = '';
  const rawTime = dep.scheduled_time || dep.departure_time || dep.arrival_time;
  if (rawTime) {
    if (rawTime.includes('T')) {
      const d = new Date(rawTime);
      if (!Number.isNaN(d.getTime())) {
        scheduledLabel = formatClock(d);
      }
    } else {
      const m = rawTime.match(/^(\d{1,2}):(\d{2})/);
      if (m) scheduledLabel = `${m[1].padStart(2, '0')}:${m[2]}`;
    }
  }

  if (typeof dep.minutes === 'number' && Number.isFinite(dep.minutes)) {
    const rounded = Math.round(dep.minutes);
    if (!scheduledLabel) {
      scheduledLabel = formatClock(new Date(nowMs + dep.minutes * 60_000));
    }
    return { minutes: rounded, scheduledLabel };
  }

  const timeRef = dep.departure_time || dep.arrival_time;
  if (timeRef) {
    if (timeRef.includes('T')) {
      const targetMs = Date.parse(timeRef);
      if (!Number.isNaN(targetMs)) {
        return {
          minutes: Math.round((targetMs - nowMs) / 60_000),
          scheduledLabel: scheduledLabel || formatClock(new Date(targetMs)),
        };
      }
    } else {
      const match = timeRef.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
      if (match) {
        const target = new Date(nowMs);
        target.setHours(Number(match[1]), Number(match[2]), Number(match[3] || 0), 0);
        let diffMin = Math.round((target.getTime() - nowMs) / 60_000);
        if (diffMin < -720) diffMin += 1440;
        return { minutes: diffMin, scheduledLabel };
      }
    }
  }

  return { minutes: 0, scheduledLabel };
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

function isGtfsRealtimeArrivalEntity(ent: HassEntity): boolean {
  const a = ent.attributes as Record<string, unknown>;
  return (
    (a.unit_of_measurement === 'min' || a.device_class === 'duration') &&
    (a.route_id !== undefined || a.trip_id !== undefined || a.headsign !== undefined)
  );
}

@customElement('m3e-transit-card')
export class M3eTransitCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETransitCardConfig;
  @state() private _pressed = false;
  @state() private _selectedLine: string | null = null;
  @state() private _showPrevious = false;
  @state() private _nowMs = Date.now();
  @state() private _selectedDep: NormalizedDeparture | null = null;
  @state() private _popupOpen = false;
  @state() private _isClosing = false;

  @query('dialog.m3e-dialog') private _dialogEl?: HTMLDialogElement;
  @query('.m3e-dialog-surface') private _surfaceEl?: HTMLElement;

  private _clockTimer?: number;

  public setConfig(config: M3ETransitCardConfig): void {
    const list = Array.isArray(config?.entities)
      ? config.entities.filter(Boolean)
      : config?.entity
        ? [config.entity]
        : [];

    if (!list.length) {
      throw new Error('m3e-transit-card: please define at least one GTFS / GTFS Realtime sensor entity');
    }

    this._config = {
      ...config,
      type: 'custom:m3e-transit-card',
      entities: list,
      auto_group_stop: config.auto_group_stop !== false,
      max_departures: config.max_departures ?? 6,
      show_previous: config.show_previous ?? false,
      wide: config.wide !== false,
      transparent: config.transparent === true,
    };
    this._showPrevious = Boolean(this._config.show_previous);
  }

  public getCardSize(): number {
    const count = this._config?.max_departures ?? 6;
    return Math.ceil((120 + count * 64) / 50);
  }

  public getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: 'auto' as const,
      min_rows: 4,
    };
  }

  public static getStubConfig(hass?: HomeAssistant): M3ETransitCardConfig {
    const gtfsEntities = hass
      ? Object.values(hass.states)
          .filter(
            (e) =>
              e.entity_id.startsWith('sensor.') &&
              (isGtfsRealtimeArrivalEntity(e) ||
                Array.isArray(e.attributes.next_departures) ||
                Array.isArray(e.attributes.departures) ||
                e.entity_id.toLowerCase().includes('gtfs')),
          )
          .map((e) => e.entity_id)
          .slice(0, 4)
      : [];
    return {
      type: 'custom:m3e-transit-card',
      entities: gtfsEntities.length ? gtfsEntities : ['sensor.gtfs2_stop'],
      auto_group_stop: true,
      max_departures: 6,
      wide: true,
      transparent: false,
    };
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement('m3e-transit-card-editor');
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._clockTimer = window.setInterval(() => {
      this._nowMs = Date.now();
    }, 15_000);
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._clockTimer) {
      window.clearInterval(this._clockTimer);
      this._clockTimer = undefined;
    }
    forceCloseDialog(this._dialogEl, this._surfaceEl ?? null, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._selectedDep = null;
    });
  }

  /**
   * Expands configured entities with sibling arrival sensors belonging to the same
   * stop device (Device Registry `device_id`) when `auto_group_stop` is enabled.
   * Essential for `bcpearce/homeassistant-gtfs-realtime` which creates Arrival 1..N per stop!
   */
  private _resolveWatchedEntityIds(hass: HomeAssistant): string[] {
    if (!this._config) return [];
    const ids = new Set<string>(this._config.entities);
    if (this._config.auto_group_stop !== false && hass.entities) {
      const deviceIds = new Set<string>();
      for (const id of this._config.entities) {
        const devId = hass.entities[id]?.device_id;
        if (devId) deviceIds.add(devId);
      }
      if (deviceIds.size > 0) {
        for (const entry of Object.values(hass.entities)) {
          if (
            entry.device_id &&
            deviceIds.has(entry.device_id) &&
            entry.entity_id.startsWith('sensor.') &&
            hass.states[entry.entity_id] &&
            isGtfsRealtimeArrivalEntity(hass.states[entry.entity_id])
          ) {
            ids.add(entry.entity_id);
          }
        }
      }
    }
    return Array.from(ids);
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (
      changedProps.has('_config') ||
      changedProps.has('_pressed') ||
      changedProps.has('_selectedLine') ||
      changedProps.has('_showPrevious') ||
      changedProps.has('_nowMs') ||
      changedProps.has('_selectedDep') ||
      changedProps.has('_popupOpen') ||
      changedProps.has('_isClosing')
    ) {
      return true;
    }
    if (changedProps.has('hass') && this._config && this.hass && !this._isClosing) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (!oldHass) return true;
      if (oldHass.language !== this.hass.language) return true;
      return this._resolveWatchedEntityIds(this.hass).some(
        (id) => oldHass.states[id] !== this.hass!.states[id],
      );
    }
    return false;
  }

  private _isItalian(): boolean {
    const lang = this.hass ? getLocale(this.hass) : 'en';
    return lang.toLowerCase().startsWith('it');
  }

  private _collectDepartures(): {
    lines: Array<{ name: string; bg: string; fg: string }>;
    departures: NormalizedDeparture[];
    stopName: string;
  } {
    const lineMap = new Map<string, { name: string; bg: string; fg: string }>();
    const all: NormalizedDeparture[] = [];
    const seenTripKeys = new Set<string>();
    let stopName = '';

    if (!this.hass || !this._config) {
      return { lines: [], departures: [], stopName: '' };
    }

    const entityIds = this._resolveWatchedEntityIds(this.hass);

    for (const entityId of entityIds) {
      const ent = this.hass.states[entityId];
      if (!ent) continue;
      const a = ent.attributes as Record<string, unknown>;

      if (!stopName) {
        const candidateStop =
          (typeof a.stop_name === 'string' && a.stop_name.trim()) ||
          (typeof a.origin_stop_name === 'string' && a.origin_stop_name.trim()) ||
          (typeof a.friendly_name === 'string' && cleanStopTitle(a.friendly_name)) ||
          '';
        if (candidateStop) stopName = candidateStop;
      }

      // 1. Multi-departure array (`vingerha/gtfs2`: `next_departures` or `departures`)
      const rawArr = Array.isArray(a.next_departures)
        ? a.next_departures
        : Array.isArray(a.departures)
          ? a.departures
          : null;

      let entries: GtfsDepartureRaw[] = [];
      let isGtfsRealtimeSingle = false;

      if (rawArr && rawArr.length > 0) {
        entries = rawArr.map((item) => {
          // gtfs2 can expose `next_departures` as plain ISO timestamp strings OR objects
          if (typeof item === 'string') {
            return {
              route_short_name: String(a.route_short_name || a.route_id || a.friendly_name || '?'),
              route_color: typeof a.route_color === 'string' ? a.route_color : undefined,
              route_text_color: typeof a.route_text_color === 'string' ? a.route_text_color : undefined,
              route_type: (a.route_type as number | string | undefined),
              headsign: String(a.headsign || a.trip_headsign || a.destination_stop_name || ''),
              departure_time: item,
              delay: typeof a.delay === 'number' ? a.delay : typeof a.delay_rt === 'number' ? a.delay_rt : undefined,
            };
          }
          return item as GtfsDepartureRaw;
        });
      } else if (ent.state && ent.state !== 'unavailable' && ent.state !== 'unknown') {
        // 2. Single arrival entity (`bcpearce/homeassistant-gtfs-realtime` OR single `gtfs2` sensor)
        const numState = Number(ent.state);
        const isMinNumeric =
          Number.isFinite(numState) &&
          (a.unit_of_measurement === 'min' || a.device_class === 'duration');
        isGtfsRealtimeSingle = isMinNumeric && isGtfsRealtimeArrivalEntity(ent);

        entries = [
          {
            route_short_name:
              (typeof a.route_short_name === 'string' && a.route_short_name.trim()) ||
              (typeof a.route_id === 'string' && a.route_id.trim()) ||
              (typeof a.route === 'string' && a.route.trim()) ||
              undefined,
            route_id: typeof a.route_id === 'string' ? a.route_id : undefined,
            route_color: typeof a.route_color === 'string' ? a.route_color : undefined,
            route_text_color: typeof a.route_text_color === 'string' ? a.route_text_color : undefined,
            route_type: a.route_type as number | string | undefined,
            headsign:
              (typeof a.headsign === 'string' && a.headsign.trim()) ||
              (typeof a.destination === 'string' && a.destination.trim()) ||
              (typeof a.trip_headsign === 'string' && a.trip_headsign.trim()) ||
              (typeof a.destination_stop_name === 'string' && a.destination_stop_name.trim()) ||
              undefined,
            minutes: isMinNumeric ? numState : undefined,
            departure_time: !isMinNumeric
              ? String(a.origin_stop_departure_time || a.next_departure || a.departure_time || ent.state)
              : typeof a.departure_time === 'string'
                ? a.departure_time
                : typeof a.arrival_time === 'string'
                  ? a.arrival_time
                  : undefined,
            delay:
              typeof a.delay === 'number'
                ? a.delay
                : typeof a.delay_rt === 'number'
                  ? a.delay_rt
                  : undefined,
            trip_id: typeof a.trip_id === 'string' ? a.trip_id : undefined,
            latitude: a.latitude as number | string | undefined,
            longitude: a.longitude as number | string | undefined,
            location_source: typeof a.location_source === 'string' ? a.location_source : undefined,
            occupancy_status: a.occupancy_status as string | number | undefined,
            is_realtime: isGtfsRealtimeSingle || Boolean(a.real_time || a.is_realtime),
          },
        ];
      }

      entries.forEach((raw, idx) => {
        const line = String(
          raw.route_short_name || raw.route_id || raw.route || cleanStopTitle(String(a.friendly_name || '?')),
        ).trim();
        const isNight = /^n/i.test(line);
        const bg =
          normalizeHexColor(raw.route_color) ||
          normalizeHexColor(typeof a.route_color === 'string' ? a.route_color : undefined) ||
          (isNight ? '#246B3B' : '#8A0E32');
        const fg =
          normalizeHexColor(raw.route_text_color) ||
          normalizeHexColor(typeof a.route_text_color === 'string' ? a.route_text_color : undefined) ||
          getContrastText(bg);

        if (!lineMap.has(line)) {
          lineMap.set(line, { name: line, bg, fg });
        }

        const { minutes, scheduledLabel } = parseMinutesFromNow(raw, this._nowMs);

        // Deduplicate identical trips if multiple sensors report the same trip_id
        if (raw.trip_id) {
          const tripKey = `${line}|${raw.trip_id}`;
          if (seenTripKeys.has(tripKey)) return;
          seenTripKeys.add(tripKey);
        }

        let deltaMin = 0;
        if (typeof raw.delay_minutes === 'number') {
          deltaMin = Math.round(raw.delay_minutes);
        } else if (typeof raw.delay_rt === 'number') {
          deltaMin = Math.abs(raw.delay_rt) > 90 ? Math.round(raw.delay_rt / 60) : Math.round(raw.delay_rt);
        } else if (typeof raw.delay === 'number') {
          deltaMin = Math.abs(raw.delay) > 90 ? Math.round(raw.delay / 60) : Math.round(raw.delay);
        }

        const isRealtime = Boolean(raw.real_time || raw.is_realtime || isGtfsRealtimeSingle || deltaMin !== 0);
        let statusKind: NormalizedDeparture['statusKind'] = 'scheduled';
        if (deltaMin > 0) statusKind = 'delayed';
        else if (deltaMin < 0) statusKind = 'early';
        else if (isGtfsRealtimeSingle) statusKind = 'live';
        else if (isRealtime) statusKind = 'on_time';

        const latNum = Number(raw.latitude);
        const lonNum = Number(raw.longitude);
        const hasCoords = Number.isFinite(latNum) && Number.isFinite(lonNum) && (latNum !== 0 || lonNum !== 0);

        all.push({
          id: `${entityId}-${line}-${idx}-${raw.trip_id ?? scheduledLabel}`,
          entityId,
          line,
          lineBg: bg,
          lineFg: fg,
          modeIcon: getModeIcon(raw.route_type ?? (a.route_type as number | string | undefined)),
          headsign:
            raw.headsign ||
            raw.destination ||
            raw.trip_headsign ||
            raw.destination_stop_name ||
            line,
          minutes,
          scheduledLabel,
          statusKind,
          deltaMin: Math.abs(deltaMin),
          occupancyLevel: parseOccupancy(raw.occupancy_status),
          tripId: raw.trip_id,
          lat: hasCoords ? latNum : undefined,
          lon: hasCoords ? lonNum : undefined,
          locationSource: raw.location_source,
        });
      });
    }

    all.sort((a, b) => a.minutes - b.minutes);
    return {
      lines: Array.from(lineMap.values()),
      departures: all,
      stopName,
    };
  }

  private async _openDeparturePopup(dep: NormalizedDeparture, originRect?: DOMRect): Promise<void> {
    if (this._popupOpen && this._dialogEl?.open) {
      try {
        if (this._dialogEl.matches(':modal')) return;
      } catch {
        // ignore
      }
      this._popupOpen = false;
    }
    this._selectedDep = dep;
    this._popupOpen = true;
    this._isClosing = false;
    await this.updateComplete;
    if (this._dialogEl) {
      openModalDialog(this._dialogEl, this._surfaceEl ?? null, {
        originRect,
        onRequestClose: () => this._closePopup(),
        onForceReset: () => {
          this._popupOpen = false;
          this._isClosing = false;
          this._selectedDep = null;
        },
      });
    }
  }

  private _closePopup(): void {
    if (!this._dialogEl || this._isClosing) return;
    this._isClosing = true;
    closeModalDialog(this._dialogEl, this._surfaceEl ?? null, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._selectedDep = null;
    });
  }

  private _openEntityMoreInfo(entityId: string): void {
    forceCloseDialog(this._dialogEl, this._surfaceEl ?? null, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._selectedDep = null;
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

  private _renderOccupancy(level: 0 | 1 | 2 | 3, it: boolean) {
    if (level === 0) return nothing;
    const title =
      level === 1
        ? it
          ? 'Posti disponibili'
          : 'Seats available'
        : level === 2
          ? it
            ? 'Affollamento medio'
            : 'Moderate crowding'
          : it
            ? 'Molto affollato'
            : 'High crowding';

    return html`
      <span class="occupancy" title=${title} aria-label=${title}>
        <ha-icon icon="mdi:account"></ha-icon>
        <ha-icon icon="mdi:account" class=${level >= 2 ? 'on' : 'off'}></ha-icon>
        <ha-icon icon="mdi:account" class=${level >= 3 ? 'on' : 'off'}></ha-icon>
      </span>
    `;
  }

  private _renderPopup() {
    const dep = this._selectedDep;
    if (!dep) return nothing;
    const it = this._isItalian();

    const statusLabel =
      dep.statusKind === 'live'
        ? it
          ? 'In tempo reale'
          : 'Live tracking'
        : dep.statusKind === 'on_time'
          ? it
            ? 'In orario · Tempo reale'
            : 'On time · Live'
          : dep.statusKind === 'early'
            ? it
              ? `In anticipo di ${dep.deltaMin} min`
              : `Early ${dep.deltaMin} min`
            : dep.statusKind === 'delayed'
              ? it
                ? `In ritardo di ${dep.deltaMin} min`
                : `Delayed ${dep.deltaMin} min`
              : it
                ? 'Orario programmato'
                : 'Scheduled';

    const hasMap = typeof dep.lat === 'number' && typeof dep.lon === 'number';
    const delta = 0.005;
    const mapUrl = hasMap
      ? `https://www.openstreetmap.org/export/embed.html?bbox=${dep.lon! - delta}%2C${dep.lat! - delta}%2C${dep.lon! + delta}%2C${dep.lat! + delta}&layer=mapnik&marker=${dep.lat!}%2C${dep.lon!}`
      : '';

    return html`
      <dialog
        class="m3e-dialog"
        @cancel=${(e: Event) => {
          e.preventDefault();
          this._closePopup();
        }}
        @click=${(e: MouseEvent) => {
          if (e.target === this._dialogEl) this._closePopup();
        }}
      >
        <div
          class="m3e-dialog-surface transit-sheet"
          @touchmove=${(e: TouchEvent) => guardDialogTouchMove(e, this._dialogEl)}
        >
          <header class="sheet-header">
            <button
              type="button"
              class="icon-circle-btn"
              aria-label=${it ? 'Chiudi' : 'Close'}
              @click=${() => this._closePopup()}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>

            <div class="sheet-title-col">
              <span class="sheet-title">${dep.headsign}</span>
              <span class="sheet-subtitle">
                ${it ? 'Linea' : 'Line'} ${dep.line}
              </span>
            </div>

            <button
              type="button"
              class="icon-circle-btn"
              aria-label="More info"
              @click=${() => this._openEntityMoreInfo(dep.entityId)}
            >
              <ha-icon icon="mdi:information-outline"></ha-icon>
            </button>
          </header>

          <div class="popup-hero-card">
            <div class="popup-hero-top">
              <span
                class="line-badge large"
                style=${styleMap({ backgroundColor: dep.lineBg, color: dep.lineFg })}
              >
                <ha-icon .icon=${dep.modeIcon}></ha-icon>
                ${dep.line}
              </span>
              <span class="popup-countdown">
                ${dep.minutes <= 0 ? (it ? 'In arrivo' : 'Due') : `${dep.minutes} min`}
              </span>
            </div>

            <div class=${classMap({ 'status-line': true, [dep.statusKind]: true })}>
              <span>${statusLabel}</span>
              ${dep.scheduledLabel
                ? html`<span>· ${it ? 'Arrivo' : 'ETA'} ${dep.scheduledLabel}</span>`
                : nothing}
            </div>
          </div>

          ${hasMap
            ? html`
                <div class="vehicle-map-card">
                  <iframe
                    class="vehicle-map-frame"
                    src=${mapUrl}
                    title=${dep.headsign}
                    loading="lazy"
                    referrerpolicy="no-referrer"
                  ></iframe>
                </div>
              `
            : nothing}
        </div>
      </dialog>
    `;
  }

  protected render() {
    if (!this._config) return nothing;
    const it = this._isItalian();
    const { lines, departures, stopName } = this._collectDepartures();

    const title = this._config.name || stopName || (it ? 'Partenze TPL' : 'Transit departures');

    const filteredByLine = this._selectedLine
      ? departures.filter((d) => d.line === this._selectedLine)
      : departures;

    const previousList = filteredByLine.filter((d) => d.minutes < 0);
    const upcomingList = filteredByLine
      .filter((d) => d.minutes >= 0)
      .slice(0, this._config.max_departures ?? 6);

    const visibleList = this._showPrevious
      ? [...previousList.slice(-2), ...upcomingList]
      : upcomingList;

    const cardClasses = {
      'transit-root': true,
      'is-pressed': this._pressed,
      'is-wide-card': this._config.wide !== false,
      'is-transparent': this._config.transparent === true,
    };

    return html`
      <ha-card
        class=${classMap(cardClasses)}
        @pointerdown=${this._handlePointerDown}
        @pointerup=${this._handlePointerRelease}
        @pointerleave=${this._handlePointerRelease}
        @pointercancel=${this._handlePointerRelease}
      >
        <!-- Stop Header & Line Filter Pills -->
        <div class="header">
          <div class="stop-row">
            <div class="stop-title-wrap">
              <ha-icon
                class="stop-icon"
                icon=${this._config.icon || 'mdi:bus-stop'}
              ></ha-icon>
              <span class="stop-title">${title}</span>
            </div>

            ${previousList.length > 0
              ? html`
                  <button
                    type="button"
                    class=${classMap({ 'prev-toggle': true, open: this._showPrevious })}
                    @click=${() => {
                      this._showPrevious = !this._showPrevious;
                    }}
                  >
                    <ha-icon icon="mdi:chevron-down"></ha-icon>
                    <span>${it ? 'Precedenti' : 'Previous'}</span>
                  </button>
                `
              : nothing}
          </div>

          ${lines.length > 1
            ? html`
                <div class="line-pills" role="group" aria-label=${it ? 'Filtra linee' : 'Filter lines'}>
                  ${lines.map((l) => {
                    const active = this._selectedLine === l.name;
                    const dimmed = this._selectedLine !== null && !active;
                    return html`
                      <button
                        type="button"
                        class=${classMap({ 'filter-pill': true, active, dimmed })}
                        style=${styleMap({ backgroundColor: l.bg, color: l.fg })}
                        aria-pressed=${String(active)}
                        @click=${() => {
                          this._selectedLine = active ? null : l.name;
                        }}
                      >
                        ${l.name}
                      </button>
                    `;
                  })}
                </div>
              `
            : nothing}
        </div>

        <!-- M3 Expressive Departures Stack -->
        <div class="departures-list">
          ${visibleList.length === 0
            ? html`
                <div class="empty-state">
                  <ha-icon icon="mdi:bus-clock"></ha-icon>
                  <span>
                    ${it ? 'Nessuna corsa programmata a breve' : 'No upcoming departures'}
                  </span>
                </div>
              `
            : visibleList.map((dep, idx) => {
                const isNext =
                  dep.minutes >= 0 &&
                  idx === (this._showPrevious ? previousList.slice(-2).length : 0);
                const statusText =
                  dep.statusKind === 'live'
                    ? it
                      ? 'Tempo reale'
                      : 'Live'
                    : dep.statusKind === 'on_time'
                      ? it
                        ? 'In orario'
                        : 'On time'
                      : dep.statusKind === 'early'
                        ? it
                          ? `Anticipo ${dep.deltaMin} min`
                          : `Early ${dep.deltaMin} min`
                        : dep.statusKind === 'delayed'
                          ? it
                            ? `Ritardo ${dep.deltaMin} min`
                            : `Delayed ${dep.deltaMin} min`
                          : it
                            ? 'Programmato'
                            : 'Scheduled';

                return html`
                  <button
                    type="button"
                    class=${classMap({
                      'dep-row': true,
                      'is-next': isNext,
                      'is-past': dep.minutes < 0,
                    })}
                    @click=${(e: MouseEvent) =>
                      this._openDeparturePopup(
                        dep,
                        (e.currentTarget as HTMLElement | null)?.getBoundingClientRect(),
                      )}
                  >
                    <div class="dep-left">
                      <div class="dep-top">
                        <ha-icon class="mode-icon" .icon=${dep.modeIcon}></ha-icon>
                        <span
                          class="line-badge"
                          style=${styleMap({ backgroundColor: dep.lineBg, color: dep.lineFg })}
                        >
                          ${dep.line}
                        </span>
                        <span class="headsign">${dep.headsign}</span>
                      </div>

                      <div class="dep-sub">
                        <span class=${classMap({ 'status-text': true, [dep.statusKind]: true })}>
                          ${statusText}
                        </span>
                        ${dep.scheduledLabel
                          ? html`<span
                              class=${dep.statusKind === 'delayed' || dep.statusKind === 'early'
                                ? 'sched-strike'
                                : 'sched-plain'}
                            >
                              · ${dep.scheduledLabel}
                            </span>`
                          : nothing}
                        ${this._renderOccupancy(dep.occupancyLevel, it)}
                      </div>
                    </div>

                    <div class="dep-right">
                      <span class="eta-num">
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
                            ${dep.minutes < 0 ? (it ? 'min fa' : 'm ago') : 'min'}
                          </span>`
                        : nothing}
                    </div>
                  </button>
                `;
              })}
        </div>
      </ha-card>

      ${this._popupOpen ? this._renderPopup() : nothing}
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
        gap: 14px;
        min-height: 160px;
        padding: 16px;
        box-sizing: border-box;
        overflow: hidden;
        color: var(--md-sys-color-on-surface);
        transition: transform 240ms cubic-bezier(0.2, 0, 0, 1);
      }

      ha-card.transit-root.is-transparent {
        --ha-card-background: transparent;
        --ha-card-box-shadow: none;
        --ha-card-border-width: 0px;
        --ha-card-border-color: transparent;
        background: transparent !important;
        box-shadow: none !important;
        border: 0 !important;
        padding: 4px 0;
      }

      ha-card.transit-root.is-pressed {
        transform: scale(var(--m3e-press-scale-tile, 0.965));
      }

      ha-card.transit-root.is-wide-card.is-pressed {
        transform: scale(var(--m3e-press-scale-card, 0.978));
      }

      .header {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .stop-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .stop-title-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .stop-icon {
        --mdc-icon-size: 22px;
        color: var(--md-sys-color-primary);
        flex-shrink: 0;
      }

      .stop-title {
        font-size: 16px;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .prev-toggle {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--md-sys-color-on-surface-variant);
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 14px;
        cursor: pointer;
      }

      .prev-toggle ha-icon {
        --mdc-icon-size: 18px;
        transition: transform 220ms cubic-bezier(0.2, 0, 0, 1);
      }

      .prev-toggle.open ha-icon {
        transform: rotate(180deg);
      }

      .line-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .filter-pill {
        appearance: none;
        border: none;
        cursor: pointer;
        height: 28px;
        padding: 0 12px;
        border-radius: 9px;
        font-family: inherit;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.2px;
        transition:
          border-radius 220ms cubic-bezier(0.2, 0, 0, 1),
          transform 180ms cubic-bezier(0.2, 0, 0, 1),
          opacity 160ms ease;
      }

      .filter-pill.active {
        border-radius: 14px;
        transform: scale(1.04);
      }

      .filter-pill.dimmed {
        opacity: 0.42;
      }

      .departures-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .dep-row {
        appearance: none;
        border: none;
        width: 100%;
        text-align: left;
        font-family: inherit;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        border-radius: 18px;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        transition:
          transform 180ms cubic-bezier(0.2, 0, 0, 1),
          border-radius 200ms cubic-bezier(0.2, 0, 0, 1),
          background-color 160ms ease;
      }

      .dep-row.is-next {
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }

      .dep-row.is-past {
        opacity: 0.62;
      }

      .dep-row:active {
        transform: scale(0.985);
        border-radius: 13px;
      }

      .dep-left {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
      }

      .dep-top {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .mode-icon {
        --mdc-icon-size: 19px;
        flex-shrink: 0;
        color: var(--md-sys-color-on-surface-variant);
      }

      .dep-row.is-next .mode-icon {
        color: var(--md-sys-color-on-primary-container);
      }

      .line-badge {
        flex-shrink: 0;
        padding: 2px 8px;
        border-radius: 7px;
        font-size: 12.5px;
        font-weight: 700;
        line-height: 16px;
      }

      .line-badge.large {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 12px;
        font-size: 15px;
      }

      .headsign {
        font-size: 14.5px;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .dep-sub {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }

      .status-text.live,
      .status-text.on_time {
        color: var(--success-color, #4caf50);
        font-weight: 600;
      }

      .status-text.early {
        color: var(--warning-color, #ffb74d);
        font-weight: 600;
      }

      .status-text.delayed {
        color: var(--md-sys-color-error);
        font-weight: 600;
      }

      .status-text.scheduled {
        color: var(--md-sys-color-on-surface-variant);
      }

      .dep-row.is-next .status-text.scheduled {
        color: var(--md-sys-color-on-primary-container);
        opacity: 0.85;
      }

      .sched-strike {
        text-decoration: line-through;
        opacity: 0.72;
      }

      .sched-plain {
        opacity: 0.82;
      }

      .occupancy {
        display: inline-flex;
        align-items: center;
        margin-left: 2px;
      }

      .occupancy ha-icon {
        --mdc-icon-size: 14px;
        margin-inline-start: -4px;
      }

      .occupancy ha-icon:first-child {
        margin-inline-start: 0;
      }

      .occupancy ha-icon.off {
        opacity: 0.3;
      }

      .dep-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }

      .eta-num {
        font-size: 22px;
        font-weight: 600;
        line-height: 1.05;
      }

      .eta-unit {
        font-size: 11.5px;
        font-weight: 500;
        opacity: 0.8;
      }

      .empty-state {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 24px 12px;
        border-radius: 18px;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface-variant);
        font-size: 13.5px;
        font-weight: 500;
      }

      /* Detail Sheet */
      .transit-sheet {
        display: flex;
        flex-direction: column;
        gap: 16px;
        max-width: 440px;
        width: 100%;
      }

      .sheet-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .sheet-title-col {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .sheet-title {
        font-size: 17px;
        font-weight: 600;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .sheet-subtitle {
        font-size: 12.5px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .icon-circle-btn {
        appearance: none;
        border: none;
        cursor: pointer;
        width: 42px;
        height: 42px;
        border-radius: 21px;
        display: grid;
        place-items: center;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        flex-shrink: 0;
        transition:
          transform 180ms cubic-bezier(0.2, 0, 0, 1),
          border-radius 180ms cubic-bezier(0.2, 0, 0, 1);
      }

      .icon-circle-btn:active {
        transform: scale(0.92);
        border-radius: 13px;
      }

      .popup-hero-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 18px;
        border-radius: 24px;
        background-color: var(--md-sys-color-surface-container-high);
      }

      .popup-hero-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .popup-countdown {
        font-size: 28px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .status-line {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13.5px;
        font-weight: 600;
      }

      .status-line.live,
      .status-line.on_time {
        color: var(--success-color, #4caf50);
      }

      .status-line.early {
        color: var(--warning-color, #ffb74d);
      }

      .status-line.delayed {
        color: var(--md-sys-color-error);
      }

      .vehicle-map-card {
        width: 100%;
        height: 220px;
        border-radius: 24px;
        overflow: hidden;
        background: var(--md-sys-color-surface-container-high);
      }

      .vehicle-map-frame {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-transit-card': M3eTransitCard;
  }
}
