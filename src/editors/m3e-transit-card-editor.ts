import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, M3ETransitCardConfig } from '../types/home-assistant';
import { getLocale } from '../utils/i18n';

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
    };
  }

  private get _isIt(): boolean {
    return getLocale(this.hass) === 'it';
  }

  private _onChanged = (e: CustomEvent<{ value: Record<string, unknown> }>): void => {
    if (!this._config) return;
    const next: M3ETransitCardConfig = {
      ...this._config,
      ...(e.detail.value as Partial<M3ETransitCardConfig>),
    };
    if (!next.title) delete next.title;
    if (!next.icon) delete next.icon;
    // Keep lines in sync if user edits entities in UI and didn't use advanced object lines
    if (
      Array.isArray(next.entities) &&
      (!next.lines || next.lines.every((l) => typeof l === 'string'))
    ) {
      delete next.lines;
    }
    this._config = next;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: next },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private _computeLabel = (schema: { name: string }): string => {
    const isIt = this._isIt;
    const labels: Record<string, string> = isIt
      ? {
          entities: 'Sensori GTFS2 (fermate / linee)',
          title: 'Titolo fermata personalizzato',
          icon: 'Icona personalizzata',
          max_departures: 'Numero massimo di partenze',
          show_duration: 'Mostra orario di arrivo / durata',
          show_previous: 'Mostra corse precedenti di default',
          show_map: 'Mostra pulsante Mappa live',
          mode_icons: 'Mostra icone mezzo sui chip filtro',
          transparent: 'Sfondo trasparente (bypassa Material You Utilities)',
          wide: 'Scala pressione card larga (wide)',
        }
      : {
          entities: 'GTFS2 sensors (stops / lines)',
          title: 'Custom stop title',
          icon: 'Custom icon',
          max_departures: 'Maximum upcoming departures',
          show_duration: 'Show arrival time / duration',
          show_previous: 'Show previous departures by default',
          show_map: 'Show Live Map button',
          mode_icons: 'Show transport mode icons on chips',
          transparent: 'Transparent background (bypasses Material You Utilities)',
          wide: 'Wide card press scale',
        };
    return labels[schema.name] ?? schema.name;
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const isIt = this._isIt;

    const sourceSchema = [
      {
        name: 'entities',
        required: true,
        selector: { entity: { domain: 'sensor', multiple: true } },
      },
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
      title: this._config.title ?? this._config.name ?? '',
      icon: this._config.icon ?? '',
      max_departures: this._config.max_departures ?? 4,
      show_duration: this._config.show_duration !== false,
      show_map: this._config.show_map !== false,
      mode_icons: this._config.mode_icons !== false,
      show_previous: this._config.show_previous === true,
      transparent: this._config.transparent === true,
      wide: this._config.wide !== false,
    };

    return html`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:bus-stop"></ha-icon>
          <span slot="header">${isIt ? 'Sensori GTFS2' : 'GTFS2 Sensors'}</span>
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

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:tune"></ha-icon>
          <span slot="header">${isIt ? 'Aspetto e Visualizzazione' : 'Appearance & Display'}</span>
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
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-transit-card-editor': M3ETransitCardEditor;
  }
}
