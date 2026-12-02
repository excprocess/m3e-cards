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
      : config.entity
        ? [config.entity]
        : [];
    this._config = {
      auto_group_stop: config.auto_group_stop !== false,
      max_departures: config.max_departures ?? 6,
      show_previous: config.show_previous ?? false,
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
    if (!next.name) delete next.name;
    if (!next.icon) delete next.icon;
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
          entities: 'Sensori fermata (GTFS Realtime / GTFS2)',
          auto_group_stop: 'Raggruppa automaticamente tutti gli arrivi della stessa fermata',
          name: 'Nome fermata personalizzato',
          icon: 'Icona personalizzata',
          max_departures: 'Numero massimo di partenze',
          show_previous: 'Mostra corse appena partite',
          wide: 'Scala pressione card larga (wide)',
          transparent: 'Sfondo trasparente (bypassa Material You Utilities)',
        }
      : {
          entities: 'Stop sensors (GTFS Realtime / GTFS2)',
          auto_group_stop: 'Auto-group all sibling arrival sensors at the same stop',
          name: 'Custom stop title',
          icon: 'Custom icon',
          max_departures: 'Maximum upcoming departures',
          show_previous: 'Show recently departed trips',
          wide: 'Wide card press scale',
          transparent: 'Transparent background (bypasses Material You Utilities)',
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
      { name: 'auto_group_stop', selector: { boolean: {} } },
    ];

    const displaySchema = [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ],
      },
      {
        name: 'max_departures',
        selector: { number: { min: 2, max: 15, step: 1, mode: 'slider' } },
      },
      { name: 'show_previous', selector: { boolean: {} } },
      { name: 'transparent', selector: { boolean: {} } },
      { name: 'wide', selector: { boolean: {} } },
    ];

    const data = {
      entities: this._config.entities ?? [],
      auto_group_stop: this._config.auto_group_stop !== false,
      name: this._config.name ?? '',
      icon: this._config.icon ?? '',
      max_departures: this._config.max_departures ?? 6,
      show_previous: this._config.show_previous === true,
      transparent: this._config.transparent === true,
      wide: this._config.wide !== false,
    };

    return html`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:bus-stop"></ha-icon>
          <span slot="header">
            ${isIt ? 'Fermata e Sensori (GTFS Realtime / GTFS2)' : 'Stop & Sensors (GTFS Realtime / GTFS2)'}
          </span>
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
          <ha-icon slot="leading-icon" icon="mdi:palette-outline"></ha-icon>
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
      --expansion-panel-summary-padding: 0 16px;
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
