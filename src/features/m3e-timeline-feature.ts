import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type {
  HassEntity,
  HomeAssistant,
  M3ETimelineFeatureConfig,
} from '../types/home-assistant';
import { getLocale } from '../utils/i18n';
import '../components/m3e-timeline-track';

export interface LovelaceCardFeatureContext {
  entity_id?: string;
  area_id?: string;
}

@customElement('m3e-timeline-feature-editor')
export class M3ETimelineFeatureEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETimelineFeatureConfig;

  public setConfig(config: M3ETimelineFeatureConfig): void {
    this._config = {
      hours_to_show: 24,
      track_height: 12,
      show_time_axis: false,
      ...config,
      type: 'custom:m3e-timeline-feature',
    };
  }

  private get _isIt(): boolean {
    return getLocale(this.hass) === 'it';
  }

  private _onChanged = (e: CustomEvent<{ value: Record<string, unknown> }>): void => {
    if (!this._config) return;
    const next: M3ETimelineFeatureConfig = {
      ...this._config,
      ...(e.detail.value as Partial<M3ETimelineFeatureConfig>),
      type: 'custom:m3e-timeline-feature',
    };
    if (!next.entity) delete next.entity;
    if (!next.active_states) delete next.active_states;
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
          hours_to_show: 'Intervallo storico (ore)',
          track_height: 'Spessore barra (px)',
          show_time_axis: 'Mostra etichette orarie',
          entity: 'Entità alternativa (opzionale, default = card)',
          active_states: 'Stati attivi personalizzati (separati da virgola)',
        }
      : {
          hours_to_show: 'History window (hours)',
          track_height: 'Track thickness (px)',
          show_time_axis: 'Show time labels',
          entity: 'Override entity (optional, defaults to card entity)',
          active_states: 'Custom active states (comma-separated)',
        };
    return labels[schema.name] ?? schema.name;
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;

    const schema = [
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
              number: { min: 8, max: 20, step: 1, mode: 'slider', unit_of_measurement: 'px' },
            },
          },
        ],
      },
      { name: 'show_time_axis', selector: { boolean: {} } },
      { name: 'entity', selector: { entity: {} } },
      { name: 'active_states', selector: { text: {} } },
    ];

    const data = {
      hours_to_show: this._config.hours_to_show ?? 24,
      track_height: this._config.track_height ?? 12,
      show_time_axis: this._config.show_time_axis === true,
      entity: this._config.entity ?? '',
      active_states: Array.isArray(this._config.active_states)
        ? this._config.active_states.join(', ')
        : (this._config.active_states ?? ''),
    };

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${schema}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._onChanged}
      ></ha-form>
    `;
  }
}

@customElement('m3e-timeline-feature')
export class M3ETimelineFeature extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public context?: LovelaceCardFeatureContext;
  @property({ attribute: false }) public stateObj?: HassEntity;
  @state() private _config?: M3ETimelineFeatureConfig;

  public static getStubConfig(): M3ETimelineFeatureConfig {
    return {
      type: 'custom:m3e-timeline-feature',
      hours_to_show: 24,
      track_height: 12,
      show_time_axis: false,
    };
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement('m3e-timeline-feature-editor');
  }

  public setConfig(config: M3ETimelineFeatureConfig): void {
    this._config = {
      hours_to_show: 24,
      track_height: 12,
      show_time_axis: false,
      ...config,
      type: 'custom:m3e-timeline-feature',
    };
  }

  private _parseActiveStates(): string[] | undefined {
    const raw = this._config?.active_states;
    if (Array.isArray(raw)) {
      const clean = raw.map((s) => String(s).trim()).filter(Boolean);
      return clean.length > 0 ? clean : undefined;
    }
    if (typeof raw === 'string' && raw.trim()) {
      const clean = raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return clean.length > 0 ? clean : undefined;
    }
    return undefined;
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const entityId =
      this._config.entity?.trim() || this.context?.entity_id || this.stateObj?.entity_id || '';
    if (!entityId) return nothing;

    return html`
      <div class="feature-shell">
        <m3e-timeline-track
          .hass=${this.hass}
          .entityId=${entityId}
          .hoursToShow=${Number(this._config.hours_to_show) || 24}
          .orientation=${'horizontal'}
          .trackHeight=${Number(this._config.track_height) || 12}
          .showTimeAxis=${this._config.show_time_axis === true}
          .compact=${true}
          .activeStates=${this._parseActiveStates()}
        ></m3e-timeline-track>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .feature-shell {
      display: flex;
      align-items: center;
      min-height: var(--feature-height, 42px);
      padding: 4px 2px;
      box-sizing: border-box;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-timeline-feature': M3ETimelineFeature;
    'm3e-timeline-feature-editor': M3ETimelineFeatureEditor;
  }
}
