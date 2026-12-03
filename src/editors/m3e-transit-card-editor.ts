import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type {
  HomeAssistant,
  M3ETransitCardConfig,
  M3ETransitTripConfig,
} from '../types/home-assistant';
import { getLocale } from '../utils/i18n';

function normalizeTrips(
  raw?: Array<[string, string] | M3ETransitTripConfig>,
): M3ETransitTripConfig[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((t) => (Array.isArray(t) ? { from: t[0] ?? '', to: t[1] ?? '' } : { ...t }));
}

@customElement('m3e-transit-card-editor')
export class M3ETransitCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETransitCardConfig;

  public setConfig(config: M3ETransitCardConfig): void {
    const list = Array.isArray(config.entities)
      ? config.entities.filter(Boolean)
      : Array.isArray(config.lines)
        ? config.lines
            .map((l) => (typeof l === 'string' ? l : l.entity))
            .filter(Boolean)
        : config.entity
          ? [config.entity]
          : [];

    this._config = {
      max_departures: config.max_departures ?? 4,
      show_duration: config.show_duration !== false,
      show_previous: config.show_previous === true,
      show_map: config.show_map !== false,
      mode_icons: config.mode_icons !== false,
      wide: config.wide !== false,
      transparent: config.transparent === true,
      ...config,
      entities: list,
      title: config.title ?? config.name,
    };
  }

  private get _isIt(): boolean {
    return getLocale(this.hass) === 'it';
  }

  private _emit(next: M3ETransitCardConfig): void {
    this._config = next;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _onChanged = (e: CustomEvent<{ value: Record<string, unknown> }>): void => {
    if (!this._config) return;
    const next: M3ETransitCardConfig = {
      ...this._config,
      ...(e.detail.value as Partial<M3ETransitCardConfig>),
    };
    if (!next.title) delete next.title;
    delete next.name;
    if (!next.icon) delete next.icon;
    if (!next.positions_url) delete next.positions_url;
    if (!next.route_url) delete next.route_url;
    if (Array.isArray(next.entities) && Array.isArray(next.lines)) {
      const hasComplexLine = next.lines.some((l) => typeof l !== 'string');
      if (!hasComplexLine) {
        delete next.lines;
      }
    }
    this._emit(next);
  };

  private _discoverLines(): string[] {
    const set = new Set<string>();
    const ids = this._config?.entities ?? [];
    for (const id of ids) {
      const attrs = (this.hass?.states[id]?.attributes ?? {}) as Record<string, unknown>;
      const routeShort = String(
        attrs.route_route_short_name ?? attrs.route_short_name ?? '',
      ).trim();
      if (routeShort && routeShort.toLowerCase() !== 'none') set.add(routeShort);
      if (Array.isArray(attrs.next_departures_lines)) {
        for (const item of attrs.next_departures_lines) {
          if (item && typeof item === 'object') {
            const r = String(
              (item as Record<string, unknown>).route_short_name ??
                (item as Record<string, unknown>).route ??
                '',
            ).trim();
            if (r) set.add(r);
          } else if (typeof item === 'string') {
            const m = item.match(/\(([^)]+)\)\s*$/);
            if (m && m[1]) set.add(m[1].trim());
          }
        }
      }
    }
    for (const k of Object.keys(this._config?.line_colors ?? {})) {
      if (k) set.add(k);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }

  private _setLineColor(line: string, color: string): void {
    if (!this._config) return;
    const nextColors = { ...(this._config.line_colors ?? {}) };
    if (color) {
      nextColors[line] = color;
    } else {
      delete nextColors[line];
    }
    const next: M3ETransitCardConfig = { ...this._config };
    if (Object.keys(nextColors).length > 0) {
      next.line_colors = nextColors;
    } else {
      delete next.line_colors;
    }
    this._emit(next);
  }

  private _addTrip(): void {
    if (!this._config) return;
    const trips = normalizeTrips(this._config.trips);
    trips.push({ from: '', to: '', name: '' });
    this._emit({ ...this._config, trips });
  }

  private _updateTrip(idx: number, patch: Partial<M3ETransitTripConfig>): void {
    if (!this._config) return;
    const trips = normalizeTrips(this._config.trips);
    if (!trips[idx]) return;
    trips[idx] = { ...trips[idx], ...patch };
    if (!trips[idx].name) delete trips[idx].name;
    this._emit({ ...this._config, trips });
  }

  private _removeTrip(idx: number): void {
    if (!this._config) return;
    const trips = normalizeTrips(this._config.trips);
    trips.splice(idx, 1);
    const next: M3ETransitCardConfig = { ...this._config };
    if (trips.length > 0) next.trips = trips;
    else delete next.trips;
    this._emit(next);
  }

  private _computeLabel = (schema: { name: string }): string => {
    const isIt = this._isIt;
    const labels: Record<string, string> = isIt
      ? {
          entities: 'Sensori linee / fermate (GTFS2)',
          positions_url: 'URL GeoJSON posizioni mezzi live (opzionale, es. /local/gtfs2/...)',
          route_url: 'URL GeoJSON percorso e fermate (opzionale, es. /local/gtfs2/...)',
          title: 'Titolo fermata / card',
          icon: 'Icona intestazione',
          max_departures: 'Numero massimo di partenze',
          show_duration: 'Mostra orario di arrivo e durata',
          show_previous: 'Mostra corse precedenti di default',
          show_map: 'Mostra pulsante Mappa live',
          mode_icons: 'Mostra icone mezzo sui chip filtro',
          wide: 'Scala pressione card larga (wide)',
          transparent: 'Sfondo trasparente (bypassa Material You Utilities)',
        }
      : {
          entities: 'Line / stop sensors (GTFS2)',
          positions_url: 'Live vehicle positions GeoJSON URL (optional, e.g. /local/gtfs2/...)',
          route_url: 'Route shape & stops GeoJSON URL (optional, e.g. /local/gtfs2/...)',
          title: 'Stop / card title',
          icon: 'Header icon',
          max_departures: 'Maximum departures',
          show_duration: 'Show arrival time & duration',
          show_previous: 'Show previous departures by default',
          show_map: 'Show Live Map button',
          mode_icons: 'Show transport mode icons on filter chips',
          wide: 'Wide card press scale',
          transparent: 'Transparent background (bypasses Material You Utilities)',
        };
    return labels[schema.name] ?? schema.name;
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const isIt = this._isIt;
    const detectedLines = this._discoverLines();
    const trips = normalizeTrips(this._config.trips);

    const sourceSchema = [
      {
        name: 'entities',
        required: true,
        selector: { entity: { domain: 'sensor', multiple: true } },
      },
      { name: 'positions_url', selector: { text: {} } },
      { name: 'route_url', selector: { text: {} } },
    ];

    const displaySchema = [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'title', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ],
      },
      {
        name: 'max_departures',
        selector: { number: { min: 2, max: 12, step: 1, mode: 'slider' } },
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'show_duration', selector: { boolean: {} } },
          { name: 'show_map', selector: { boolean: {} } },
        ],
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'mode_icons', selector: { boolean: {} } },
          { name: 'show_previous', selector: { boolean: {} } },
        ],
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'transparent', selector: { boolean: {} } },
          { name: 'wide', selector: { boolean: {} } },
        ],
      },
    ];

    const data = {
      entities: this._config.entities ?? [],
      positions_url: this._config.positions_url ?? '',
      route_url: this._config.route_url ?? '',
      title: this._config.title ?? this._config.name ?? '',
      icon: this._config.icon ?? '',
      max_departures: this._config.max_departures ?? 4,
      show_duration: this._config.show_duration !== false,
      show_previous: this._config.show_previous === true,
      show_map: this._config.show_map !== false,
      mode_icons: this._config.mode_icons !== false,
      transparent: this._config.transparent === true,
      wide: this._config.wide !== false,
    };

    return html`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:bus-clock"></ha-icon>
          <span slot="header">${isIt ? 'Sensori GTFS2 & GeoJSON' : 'GTFS2 Sensors & GeoJSON'}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${sourceSchema}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <!-- Per-Line Color Picker (affects ONLY line badge, map dots/route, and journey rail) -->
        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:palette-outline"></ha-icon>
          <span slot="header">
            ${isIt ? 'Colori per linea (badge, mappa e fermate)' : 'Line colors (badge, map & stops)'}
          </span>
          <div class="panel-body">
            ${detectedLines.length === 0
              ? html`
                  <div class="hint-text">
                    ${isIt
                      ? 'Seleziona prima i sensori GTFS2 per rilevare le linee.'
                      : 'Select GTFS2 sensors first to detect lines.'}
                  </div>
                `
              : html`
                  <div class="line-colors-list">
                    ${detectedLines.map((line) => {
                      const val = this._config?.line_colors?.[line] ?? '';
                      return html`
                        <div class="line-color-row">
                          <span
                            class="line-preview-badge"
                            style=${val ? `background:${val};color:#fff;` : ''}
                          >
                            ${line}
                          </span>
                          <span class="line-label">
                            ${isIt ? `Linea ${line}` : `Line ${line}`}
                          </span>
                          <input
                            type="color"
                            class="color-swatch"
                            .value=${val || '#1976d2'}
                            @input=${(e: Event) =>
                              this._setLineColor(line, (e.target as HTMLInputElement).value)}
                          />
                          ${val
                            ? html`
                                <button
                                  type="button"
                                  class="reset-btn"
                                  title=${isIt ? 'Ripristina default' : 'Reset'}
                                  @click=${() => this._setLineColor(line, '')}
                                >
                                  <ha-icon icon="mdi:close"></ha-icon>
                                </button>
                              `
                            : nothing}
                        </div>
                      `;
                    })}
                  </div>
                `}
          </div>
        </ha-expansion-panel>

        <!-- Custom Trips Builder -->
        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:map-marker-path"></ha-icon>
          <span slot="header">
            ${isIt ? `Viaggi personalizzati (${trips.length})` : `Custom trips (${trips.length})`}
          </span>
          <div class="panel-body">
            <div class="trips-list">
              ${trips.map(
                (trip, idx) => html`
                  <div class="trip-card">
                    <div class="trip-row-top">
                      <input
                        type="text"
                        class="m3-input"
                        placeholder=${isIt ? 'Nome viaggio (opzionale)' : 'Trip name (optional)'}
                        .value=${trip.name ?? ''}
                        @input=${(e: Event) =>
                          this._updateTrip(idx, {
                            name: (e.target as HTMLInputElement).value,
                          })}
                      />
                      <button
                        type="button"
                        class="reset-btn"
                        aria-label=${isIt ? 'Rimuovi viaggio' : 'Remove trip'}
                        @click=${() => this._removeTrip(idx)}
                      >
                        <ha-icon icon="mdi:delete-outline"></ha-icon>
                      </button>
                    </div>
                    <div class="trip-grid">
                      <input
                        type="text"
                        class="m3-input"
                        placeholder=${isIt ? 'Da fermata (es. VERTUNNI/SALCITO)' : 'From stop'}
                        .value=${trip.from ?? ''}
                        @input=${(e: Event) =>
                          this._updateTrip(idx, {
                            from: (e.target as HTMLInputElement).value,
                          })}
                      />
                      <input
                        type="text"
                        class="m3-input"
                        placeholder=${isIt ? 'A fermata (es. GARDENIE)' : 'To stop'}
                        .value=${trip.to ?? ''}
                        @input=${(e: Event) =>
                          this._updateTrip(idx, {
                            to: (e.target as HTMLInputElement).value,
                          })}
                      />
                    </div>
                  </div>
                `,
              )}
              <button type="button" class="add-trip-btn" @click=${() => this._addTrip()}>
                <ha-icon icon="mdi:plus"></ha-icon>
                <span>${isIt ? 'Aggiungi viaggio' : 'Add trip'}</span>
              </button>
            </div>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:tune"></ha-icon>
          <span slot="header">
            ${isIt ? 'Aspetto e visualizzazione' : 'Appearance & Display'}
          </span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${displaySchema}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    ha-expansion-panel {
      display: block;
      --expansion-panel-content-padding: 0;
    }

    .panel-body {
      padding: 12px 16px 16px;
    }

    .hint-text {
      font-size: 13px;
      color: var(--secondary-text-color);
    }

    .line-colors-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .line-color-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .line-preview-badge {
      min-width: 38px;
      height: 28px;
      padding: 0 8px;
      border-radius: 14px;
      display: grid;
      place-items: center;
      font-size: 12.5px;
      font-weight: 700;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
    }

    .line-label {
      flex: 1;
      font-size: 14px;
      font-weight: 500;
    }

    .color-swatch {
      width: 36px;
      height: 30px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      background: transparent;
      cursor: pointer;
      padding: 2px;
    }

    .reset-btn {
      appearance: none;
      border: 0;
      width: 32px;
      height: 32px;
      border-radius: 16px;
      display: grid;
      place-items: center;
      background: var(--secondary-background-color);
      color: var(--secondary-text-color);
      cursor: pointer;
    }

    .reset-btn ha-icon {
      --mdc-icon-size: 18px;
    }

    .trips-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .trip-card {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 10px;
      border-radius: 12px;
      background: var(--secondary-background-color);
    }

    .trip-row-top {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .trip-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .m3-input {
      width: 100%;
      height: 38px;
      padding: 0 12px;
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13.5px;
      box-sizing: border-box;
    }

    .add-trip-btn {
      appearance: none;
      border: 1px dashed var(--divider-color);
      border-radius: 12px;
      height: 40px;
      background: transparent;
      color: var(--primary-color);
      font: inherit;
      font-size: 13.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      cursor: pointer;
    }

    .add-trip-btn ha-icon {
      --mdc-icon-size: 18px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-transit-card-editor': M3ETransitCardEditor;
  }
}
