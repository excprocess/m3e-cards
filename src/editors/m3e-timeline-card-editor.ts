import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, M3ETimelineCardConfig } from '../types/home-assistant';
import { getLocale } from '../utils/i18n';

@customElement('m3e-timeline-card-editor')
export class M3ETimelineCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETimelineCardConfig;

  public setConfig(config: M3ETimelineCardConfig): void {
    this._config = {
      hours_to_show: 24,
      orientation: 'horizontal',
      track_height: 14,
      show_time_axis: true,
      show_legend: true,
      tap_action: 'more-info',
      transparent: false,
      ...config,
    };
  }

  private get _isIt(): boolean {
    return getLocale(this.hass) === 'it';
  }

  private _emit(next: M3ETimelineCardConfig): void {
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
    const next: M3ETimelineCardConfig = {
      ...this._config,
      ...(e.detail.value as Partial<M3ETimelineCardConfig>),
    };
    if (!next.icon) delete next.icon;
    if (!next.active_states) delete next.active_states;
    this._emit(next);
  };

  private _computeLabel = (schema: { name: string }): string => {
    const isIt = this._isIt;
    const labels: Record<string, string> = isIt
      ? {
          entity: 'Entità',
          name: 'Nome personalizzato',
          icon: 'Icona personalizzata',
          hours_to_show: 'Intervallo storico (ore)',
          orientation: 'Orientamento',
          track_height: 'Spessore barra (px)',
          show_time_axis: 'Mostra etichette orarie',
          show_legend: 'Mostra legenda On / Off',
          active_states: 'Stati attivi personalizzati (separati da virgola)',
          tap_action: 'Azione al tap sull’intestazione',
          transparent: 'Sfondo trasparente (bypassa Material You Utilities)',
        }
      : {
          entity: 'Entity',
          name: 'Custom name',
          icon: 'Custom icon',
          hours_to_show: 'History window (hours)',
          orientation: 'Orientation',
          track_height: 'Track thickness (px)',
          show_time_axis: 'Show time labels',
          show_legend: 'Show On / Off legend',
          active_states: 'Custom active states (comma-separated)',
          tap_action: 'Header tap action',
          transparent: 'Transparent background (bypasses Material You Utilities)',
        };
    return labels[schema.name] ?? schema.name;
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const isIt = this._isIt;

    const mainSchema = [
      {
        name: 'entity',
        required: true,
        selector: { entity: {} },
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'name', selector: { text: {} } },
          { name: 'icon', selector: { icon: {} } },
        ],
      },
    ];

    const timelineSchema = [
      {
        type: 'grid',
        name: '',
        schema: [
          {
            name: 'hours_to_show',
            selector: {
              number: { min: 1, max: 168, step: 1, mode: 'box', unit_of_measurement: 'h' },
            },
          },
          {
            name: 'track_height',
            selector: {
              number: { min: 8, max: 24, step: 1, mode: 'slider', unit_of_measurement: 'px' },
            },
          },
        ],
      },
      {
        name: 'orientation',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'horizontal', label: isIt ? 'Orizzontale (sinistra → destra)' : 'Horizontal (left → right)' },
              { value: 'vertical', label: isIt ? 'Verticale (alto → basso)' : 'Vertical (top → bottom)' },
            ],
          },
        },
      },
      { name: 'show_time_axis', selector: { boolean: {} } },
      { name: 'show_legend', selector: { boolean: {} } },
      { name: 'active_states', selector: { text: {} } },
    ];

    const behaviorSchema = [
      {
        name: 'tap_action',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'more-info', label: isIt ? 'Dettagli (More-info)' : 'More info' },
              { value: 'toggle', label: isIt ? 'Toggle (se supportato)' : 'Toggle (if supported)' },
              { value: 'none', label: isIt ? 'Nessuna azione' : 'None' },
            ],
          },
        },
      },
      { name: 'transparent', selector: { boolean: {} } },
    ];

    const data = {
      entity: this._config.entity ?? '',
      name: typeof this._config.name === 'string' ? this._config.name : '',
      icon: this._config.icon ?? '',
      hours_to_show: this._config.hours_to_show ?? 24,
      track_height: this._config.track_height ?? 14,
      orientation: this._config.orientation ?? 'horizontal',
      show_time_axis: this._config.show_time_axis !== false,
      show_legend: this._config.show_legend !== false,
      active_states: Array.isArray(this._config.active_states)
        ? this._config.active_states.join(', ')
        : (this._config.active_states ?? ''),
      tap_action: this._config.tap_action ?? 'more-info',
      transparent: this._config.transparent === true,
    };

    return html`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:timeline-clock-outline"></ha-icon>
          <span slot="header">${isIt ? 'Entità' : 'Entity'}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${mainSchema}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:tune-variant"></ha-icon>
          <span slot="header">${isIt ? 'Barra Timeline' : 'Timeline Track'}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${timelineSchema}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:palette-outline"></ha-icon>
          <span slot="header">${isIt ? 'Aspetto e Interazione' : 'Appearance & Behavior'}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${behaviorSchema}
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
    'm3e-timeline-card-editor': M3ETimelineCardEditor;
  }
}
