import { LitElement, css, html, nothing, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type {
  HassEntity,
  HomeAssistant,
  M3ETimelineCardConfig,
} from '../types/home-assistant';
import { m3eBaseStyles } from '../styles/m3e-tokens';
import { resolveEntityName } from '../utils/entity-display';
import {
  formatDurationShort,
  type TimelineScrubDetail,
  type TimelineSummaryDetail,
} from '../components/m3e-timeline-track';
import '../components/m3e-timeline-track';
import '../editors/m3e-timeline-card-editor';

const ACTIVE_SET = new Set([
  'on',
  'open',
  'opening',
  'detected',
  'home',
  'playing',
  'heat',
  'heating',
  'cool',
  'cooling',
  'auto',
  'unlocked',
  'occupied',
  'wet',
  'problem',
  'running',
  'true',
  'active',
  'charging',
]);

@customElement('m3e-timeline-card')
export class M3ETimelineCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETimelineCardConfig;
  @state() private _pressed = false;
  @state() private _summary: TimelineSummaryDetail | null = null;
  @state() private _scrub: TimelineScrubDetail | null = null;

  public static getStubConfig(hass?: HomeAssistant): M3ETimelineCardConfig {
    const entity = hass
      ? Object.keys(hass.states).find(
          (id) =>
            id.startsWith('binary_sensor.') ||
            id.startsWith('person.') ||
            id.startsWith('light.') ||
            id.startsWith('switch.'),
        )
      : undefined;
    return {
      type: 'custom:m3e-timeline-card',
      entity: entity ?? 'binary_sensor.motion',
      hours_to_show: 24,
      compact: false,
      track_height: 14,
      show_time_axis: true,
      show_legend: true,
      tap_action: 'more-info',
      transparent: false,
    };
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement('m3e-timeline-card-editor');
  }

  public setConfig(config: M3ETimelineCardConfig): void {
    if (!config || !config.entity) {
      throw new Error('m3e-timeline-card: you must define an entity');
    }
    this._config = {
      hours_to_show: 24,
      compact: false,
      track_height: 14,
      show_time_axis: true,
      show_legend: true,
      tap_action: 'more-info',
      transparent: false,
      ...config,
    };
  }

  public getCardSize(): number {
    return this._config?.compact ? 1 : 2;
  }

  public getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: 'auto' as const,
      min_rows: this._config?.compact ? 1 : 2,
    };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this._config) return false;
    if (
      changedProps.has('_config') ||
      changedProps.has('_pressed') ||
      changedProps.has('_summary') ||
      changedProps.has('_scrub')
    ) {
      return true;
    }
    if (changedProps.has('hass')) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (!oldHass || !this.hass) return true;
      return (
        oldHass.states[this._config.entity] !== this.hass.states[this._config.entity] ||
        oldHass.themes?.darkMode !== this.hass.themes?.darkMode
      );
    }
    return true;
  }

  private get _isIt(): boolean {
    return (this.hass?.language ?? 'it').toLowerCase().startsWith('it');
  }

  private get _entity(): HassEntity | undefined {
    return this._config?.entity ? this.hass?.states[this._config.entity] : undefined;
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

  private _isEntityActive(ent?: HassEntity): boolean {
    if (!ent) return false;
    const low = String(ent.state ?? '').trim().toLowerCase();
    const custom = this._parseActiveStates();
    if (custom) return custom.some((s) => s.toLowerCase() === low);
    return ACTIVE_SET.has(low);
  }

  private _handleHeaderTap(): void {
    if (!this.hass || !this._config?.entity) return;
    const action = this._config.tap_action ?? 'more-info';
    if (action === 'none') return;
    if (action === 'toggle') {
      const domain = this._config.entity.split('.')[0];
      if (['light', 'switch', 'fan', 'input_boolean', 'cover', 'lock'].includes(domain)) {
        this.hass.callService('homeassistant', 'toggle', { entity_id: this._config.entity });
        return;
      }
    }
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        detail: { entityId: this._config.entity },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _onSummary = (e: CustomEvent<TimelineSummaryDetail>): void => {
    this._summary = e.detail;
  };

  private _onScrub = (e: CustomEvent<TimelineScrubDetail | null>): void => {
    this._scrub = e.detail;
  };

  protected render() {
    if (!this._config) return nothing;
    const ent = this._entity;
    const isIt = this._isIt;
    const isActive = this._isEntityActive(ent);
    const compact = this._config.compact === true;
    const title = resolveEntityName(this.hass, ent, this._config.name) || this._config.entity;
    const formattedState =
      this.hass && ent && typeof this.hass.formatEntityState === 'function'
        ? this.hass.formatEntityState(ent)
        : String(ent?.state ?? (isIt ? 'Sconosciuto' : 'Unknown'));
    const activeDur =
      this._summary && this._summary.activeMs > 0
        ? formatDurationShort(this._summary.activeMs, isIt)
        : null;
    const defaultSubtitle = activeDur
      ? `${formattedState} · ${activeDur} ${isIt ? 'attivo' : 'active'}`
      : formattedState;
    const subtitle = this._scrub
      ? `${this._scrub.stateLabel} · ${this._scrub.timeRange} (${this._scrub.duration})`
      : defaultSubtitle;
    const clickable = (this._config.tap_action ?? 'more-info') !== 'none';
    const trackThickness = compact
      ? Math.min(Number(this._config.track_height) || 10, 12)
      : Number(this._config.track_height) || 14;

    return html`
      <ha-card
        class="timeline-card is-horizontal ${compact ? 'is-compact' : ''} ${this._config.transparent ? 'is-transparent' : ''} ${this._pressed ? 'is-pressed' : ''}"
      >
        <div
          class="card-header ${clickable ? 'is-clickable' : ''}"
          role=${clickable ? 'button' : 'presentation'}
          tabindex=${clickable ? '0' : '-1'}
          @pointerdown=${() => {
            if (clickable) this._pressed = true;
          }}
          @pointerup=${() => {
            this._pressed = false;
          }}
          @pointerleave=${() => {
            this._pressed = false;
          }}
          @pointercancel=${() => {
            this._pressed = false;
          }}
          @click=${() => this._handleHeaderTap()}
        >
          <span class="icon-badge ${isActive ? 'is-active' : ''}" aria-hidden="true">
            ${this._config.icon
              ? html`<ha-icon .icon=${this._config.icon}></ha-icon>`
              : ent
                ? html`<ha-state-icon .hass=${this.hass} .stateObj=${ent}></ha-state-icon>`
                : html`<ha-icon icon="mdi:timeline-clock-outline"></ha-icon>`}
          </span>

          <div class="title-col">
            <span class="card-title">${title}</span>
            ${!compact ? html`<span class="card-sub">${subtitle}</span>` : nothing}
          </div>

          ${compact
            ? html`<span class="compact-state">${subtitle}</span>`
            : this._config.show_legend !== false
              ? html`
                  <div class="legend-pills" aria-hidden="true">
                    <span class="legend-item">
                      <span class="legend-dot is-active"></span>
                      <span>On</span>
                    </span>
                    <span class="legend-item">
                      <span class="legend-dot is-inactive"></span>
                      <span>Off</span>
                    </span>
                  </div>
                `
              : nothing}
        </div>

        <div class="track-wrap">
          <m3e-timeline-track
            .hass=${this.hass}
            .entityId=${this._config.entity}
            .hoursToShow=${Number(this._config.hours_to_show) || 24}
            .orientation=${'horizontal'}
            .trackHeight=${trackThickness}
            .showTimeAxis=${this._config.show_time_axis !== false}
            .compact=${compact}
            .activeStates=${this._parseActiveStates()}
            @m3e-timeline-summary=${this._onSummary}
            @m3e-timeline-scrub=${this._onScrub}
          ></m3e-timeline-track>
        </div>
      </ha-card>
    `;
  }

  static styles = [
    m3eBaseStyles,
    css`
      :host {
        display: block;
        width: 100%;
        height: 100%;
      }

      ha-card.timeline-card {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 16px 18px;
        overflow: visible;
        height: 100%;
        box-sizing: border-box;
      }

      ha-card.timeline-card.is-compact {
        gap: 9px;
        padding: 10px 14px 11px;
      }

      ha-card.timeline-card.is-compact .card-header {
        gap: 9px;
      }

      ha-card.timeline-card.is-compact .icon-badge {
        width: 30px;
        height: 30px;
      }

      ha-card.timeline-card.is-compact .icon-badge ha-icon,
      ha-card.timeline-card.is-compact .icon-badge ha-state-icon {
        --mdc-icon-size: 17px;
      }

      ha-card.timeline-card.is-compact .card-title {
        font-size: 14px;
        line-height: 18px;
      }

      .compact-state {
        flex-shrink: 0;
        font-size: 12px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      ha-card.timeline-card.is-transparent {
        --ha-card-background: transparent;
        --ha-card-box-shadow: none;
        --ha-card-border-width: 0px;
        --ha-card-border-color: transparent;
        background: transparent !important;
        box-shadow: none !important;
        border: 0 !important;
        padding: 6px 2px;
      }

      .card-header {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        -webkit-tap-highlight-color: transparent;
      }

      .card-header.is-clickable {
        cursor: pointer;
      }

      .icon-badge {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        background: var(--md-sys-color-surface-container-highest, #32353d);
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        transition:
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default),
          border-radius var(--m3e-spring-spatial-fast);
      }

      .icon-badge.is-active {
        border-radius: 14px;
        background: var(--md-sys-color-primary-container, #2d4473);
        color: var(--md-sys-color-on-primary-container, #d8e2ff);
      }

      .icon-badge ha-icon,
      .icon-badge ha-state-icon {
        --mdc-icon-size: 21px;
      }

      .title-col {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }

      .card-title {
        font-size: 15.5px;
        font-weight: 600;
        line-height: 21px;
        color: var(--md-sys-color-on-surface, #e2e2e9);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .card-sub {
        font-size: 12.5px;
        font-weight: 500;
        line-height: 17px;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .legend-pills {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
        padding: 4px 10px;
        border-radius: 9999px;
        background: var(--md-sys-color-surface-container-low, rgba(128, 128, 128, 0.1));
        font-size: 11px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant, #c4c6d0);
      }

      .legend-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }

      .legend-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }

      .legend-dot.is-active {
        background: var(--md-sys-color-primary, var(--state-active-color, #a8c7fa));
      }

      .legend-dot.is-inactive {
        background: var(--md-sys-color-surface-container-highest, #363942);
      }

      .track-wrap {
        width: 100%;
        flex: 1 1 auto;
        display: flex;
        align-items: center;
      }

      .is-vertical .track-wrap {
        justify-content: center;
        align-items: stretch;
        min-height: 190px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-timeline-card': M3ETimelineCard;
  }
}
