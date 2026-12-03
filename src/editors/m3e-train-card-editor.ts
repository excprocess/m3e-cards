import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, M3ETrainCardConfig } from '../types/home-assistant';
import { getLocale } from '../utils/i18n';

@customElement('m3e-train-card-editor')
export class M3ETrainCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETrainCardConfig;

  public setConfig(config: M3ETrainCardConfig): void {
    this._config = {
      max_trains: config.max_trains ?? 6,
      show_filters: config.show_filters !== false,
      show_departed: config.show_departed === true,
      imminent_minutes: config.imminent_minutes ?? 5,
      wide: config.wide !== false,
      transparent: config.transparent === true,
      ...config,
      entity: config.entity || config.sensor || '',
    };
  }

  private get _isIt(): boolean {
    return getLocale(this.hass) === 'it';
  }

  private _onChanged = (e: CustomEvent<{ value: Record<string, unknown> }>): void => {
    if (!this._config) return;
    const next: M3ETrainCardConfig = {
      ...this._config,
      ...(e.detail.value as Partial<M3ETrainCardConfig>),
    };
    delete next.sensor;
    if (!next.arrivals_entity) delete next.arrivals_entity;
    if (!next.name) delete next.name;
    if (!next.subtitle) delete next.subtitle;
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
          entity: 'Sensore stazione / partenze (MyTreno / ViaggiaTreno)',
          arrivals_entity: 'Sensore arrivi separato (opzionale)',
          name: 'Nome stazione personalizzato',
          subtitle: 'Sottotitolo / Linea',
          icon: 'Icona intestazione',
          max_trains: 'Numero massimo di treni',
          show_filters: 'Mostra chip filtro destinazione / origine',
          show_departed: 'Mostra treni già partiti/arrivati di default',
          imminent_minutes: 'Soglia indicatore lampeggiante partenza/arrivo (min, 0 = disattivo)',
          wide: 'Scala pressione card larga (wide)',
          transparent: 'Sfondo trasparente (bypassa Material You Utilities)',
        }
      : {
          entity: 'Station / departures sensor (MyTreno / ViaggiaTreno)',
          arrivals_entity: 'Separate arrivals sensor (optional)',
          name: 'Custom station title',
          subtitle: 'Subtitle / Line name',
          icon: 'Header icon',
          max_trains: 'Maximum trains',
          show_filters: 'Show destination / origin filter chips',
          show_departed: 'Show departed/arrived trains by default',
          imminent_minutes: 'Imminent departure/arrival blinker threshold (min, 0 = off)',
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
        name: 'entity',
        required: true,
        selector: { entity: { domain: 'sensor' } },
      },
      {
        name: 'arrivals_entity',
        selector: { entity: { domain: 'sensor' } },
      },
    ];

    const displaySchema = [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'name', selector: { text: {} } },
          { name: 'subtitle', selector: { text: {} } },
        ],
      },
      { name: 'icon', selector: { icon: {} } },
      {
        name: 'max_trains',
        selector: { number: { min: 2, max: 15, step: 1, mode: 'slider' } },
      },
      {
        name: 'imminent_minutes',
        selector: { number: { min: 0, max: 30, step: 1, mode: 'slider', unit_of_measurement: 'min' } },
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'show_filters', selector: { boolean: {} } },
          { name: 'show_departed', selector: { boolean: {} } },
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
      entity: this._config.entity ?? this._config.sensor ?? '',
      arrivals_entity: this._config.arrivals_entity ?? '',
      name: this._config.name ?? '',
      subtitle: this._config.subtitle ?? '',
      icon: this._config.icon ?? '',
      max_trains: this._config.max_trains ?? 6,
      imminent_minutes: this._config.imminent_minutes ?? 5,
      show_filters: this._config.show_filters !== false,
      show_departed: this._config.show_departed === true,
      transparent: this._config.transparent === true,
      wide: this._config.wide !== false,
    };

    return html`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:train"></ha-icon>
          <span slot="header">
            ${isIt ? 'Stazione (MyTreno / ViaggiaTreno)' : 'Station (MyTreno / ViaggiaTreno)'}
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
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-train-card-editor': M3ETrainCardEditor;
  }
}
