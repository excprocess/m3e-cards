import { LitElement, css, html, nothing, PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import { m3eBaseStyles, m3eDialogStyles } from '../styles/m3e-tokens';
import type { HassEntity, HomeAssistant, LovelaceCardConfig } from '../types/home-assistant';
import { openModalDialog, closeModalDialog, forceCloseDialog } from '../utils/dialog-motion';
import { guardDialogTouchMove } from '../utils/scroll-lock';
import { getLocale } from '../utils/i18n';
import '../editors/m3e-distribution-card-editor';

export type M3EDistributionTone =
  | 'blue'
  | 'amber'
  | 'coral'
  | 'green'
  | 'purple'
  | 'teal'
  | 'pink'
  | 'grey'
  | '';

export interface M3EDistributionEntityConfig {
  entity: string;
  name?: string;
  color?: M3EDistributionTone | string;
  icon?: string;
  group?: string;
  is_free?: boolean;
}

export interface M3EDistributionCardConfig extends LovelaceCardConfig {
  title?: string;
  subtitle?: string;
  icon?: string;
  entities: Array<string | M3EDistributionEntityConfig>;
  total?: number;
  total_entity?: string;
  total_display?: string;
  unit?: string;
  free_label?: string;
  warn_threshold?: number;
  show_percentage?: boolean;
  show_legend?: boolean;
  show_free_segment?: boolean;
  tap_action?: 'popup' | 'more-info' | 'none';
}

interface ResolvedMember {
  entityId: string;
  name: string;
  value: number;
  unit: string;
  icon: string;
  color: string;
  isFree: boolean;
}

interface DistributionSegment {
  key: string;
  name: string;
  value: number;
  pct: number;
  color: string;
  icon: string;
  isFree: boolean;
  entityId?: string;
  members: ResolvedMember[];
}

const TONE_HEX: Record<string, string> = {
  blue: '#4285F4',
  amber: '#F9AB00',
  coral: '#E8715A',
  green: '#34A853',
  purple: '#A142F4',
  teal: '#12B5CB',
  pink: '#F538A0',
  grey: '#80868B',
};

const AUTO_PALETTE = [
  'var(--md-sys-color-primary, #4285f4)',
  '#34A853',
  '#F9AB00',
  '#A142F4',
  '#12B5CB',
  '#E8715A',
  '#F538A0',
];

function parseNum(raw: unknown): number | null {
  if (raw === undefined || raw === null || raw === '') return null;
  const n = Number(String(raw).replace(',', '.').trim());
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function formatVal(val: number, unit: string): string {
  const rounded =
    Math.abs(val) >= 100 || Number.isInteger(val) ? String(Math.round(val)) : val.toFixed(1);
  if (!unit) return rounded;
  return unit === '%' || unit === '°C' || unit === '°F' ? `${rounded}${unit}` : `${rounded} ${unit}`;
}

function resolveToneColor(tone: string | undefined, idx: number): string {
  if (tone && TONE_HEX[tone]) return TONE_HEX[tone];
  if (tone && (tone.startsWith('#') || tone.startsWith('rgb') || tone.startsWith('var('))) {
    return tone;
  }
  return AUTO_PALETTE[idx % AUTO_PALETTE.length];
}

@customElement('m3e-distribution-card')
export class M3EDistributionCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3EDistributionCardConfig;
  @state() private _pressed = false;
  @state() private _popupOpen = false;
  @state() private _isClosing = false;
  @state() private _activeSegKey: string | null = null;

  @query('.dist-card') private _cardEl?: HTMLElement;
  @query('dialog.m3e-dialog') private _dialogEl?: HTMLDialogElement;
  @query('.m3e-dialog-surface') private _surfaceEl?: HTMLElement;

  private _prevStates: Record<string, HassEntity | undefined> = {};

  public static getConfigElement(): HTMLElement {
    return document.createElement('m3e-distribution-card-editor');
  }

  public static getStubConfig(hass?: HomeAssistant): M3EDistributionCardConfig {
    const sensors = hass
      ? Object.keys(hass.states)
          .filter((id) => id.startsWith('sensor.') && parseNum(hass.states[id]?.state) !== null)
          .slice(0, 3)
      : [];
    return {
      type: 'custom:m3e-distribution-card',
      title: 'Storage & Resources',
      entities: sensors.length
        ? sensors.map((id) => ({ entity: id }))
        : [{ entity: 'sensor.disk_use' }, { entity: 'sensor.memory_use' }],
      show_percentage: true,
      show_legend: true,
      show_free_segment: true,
      warn_threshold: 85,
      tap_action: 'popup',
    };
  }

  public setConfig(config: M3EDistributionCardConfig): void {
    if (!config || !Array.isArray(config.entities) || config.entities.length === 0) {
      throw new Error('m3e-distribution-card: entities array is required');
    }
    this._config = {
      show_percentage: true,
      show_legend: true,
      show_free_segment: true,
      warn_threshold: 85,
      tap_action: 'popup',
      ...config,
    };
  }

  public getCardSize(): number {
    return this._config?.show_legend === false ? 2 : 3;
  }

  public getGridOptions() {
    return { rows: 'auto' as const, min_rows: 2, columns: 12, min_columns: 6 };
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    forceCloseDialog(this._dialogEl, this._surfaceEl ?? null, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._activeSegKey = null;
    });
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (
      changedProps.has('_config') ||
      changedProps.has('_pressed') ||
      changedProps.has('_popupOpen') ||
      changedProps.has('_isClosing') ||
      changedProps.has('_activeSegKey')
    ) {
      return true;
    }

    if (changedProps.has('hass') && this._config && this.hass) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (!oldHass) return true;
      if (oldHass.language !== this.hass.language) return true;
      if (oldHass.themes?.darkMode !== this.hass.themes?.darkMode) return true;

      const watched: string[] = [];
      if (this._config.total_entity) watched.push(this._config.total_entity);
      for (const item of this._config.entities) {
        const eid = typeof item === 'string' ? item : item.entity;
        if (eid) watched.push(eid);
      }

      let changed = false;
      for (const id of watched) {
        const next = this.hass.states[id];
        if (next !== this._prevStates[id]) {
          this._prevStates[id] = next;
          changed = true;
        }
      }
      return changed;
    }
    return false;
  }

  private _normalizeEntities(): M3EDistributionEntityConfig[] {
    if (!this._config?.entities) return [];
    return this._config.entities
      .map((item) => (typeof item === 'string' ? { entity: item } : item))
      .filter((item) => Boolean(item.entity));
  }

  private _computeDistribution(): {
    segments: DistributionSegment[];
    usedValue: number;
    totalValue: number;
    freeValue: number;
    usedPct: number;
    unit: string;
    isWarn: boolean;
    totalText: string;
  } {
    const isIt = getLocale(this.hass) === 'it';
    const items = this._normalizeEntities();
    let detectedUnit = this._config?.unit?.trim() || '';

    const members: ResolvedMember[] = [];
    items.forEach((item, idx) => {
      const ent = this.hass?.states[item.entity];
      const val = parseNum(ent?.state) ?? 0;
      const u = String(ent?.attributes.unit_of_measurement ?? '').trim();
      if (!detectedUnit && u) detectedUnit = u;
      const name =
        item.name?.trim() || String(ent?.attributes.friendly_name || item.entity);
      const icon =
        item.icon?.trim() ||
        String(ent?.attributes.icon || (item.is_free ? 'mdi:check-circle-outline' : 'mdi:circle-slice-8'));
      members.push({
        entityId: item.entity,
        name,
        value: val,
        unit: u || detectedUnit,
        icon,
        color: resolveToneColor(item.color, idx),
        isFree: Boolean(item.is_free),
      });
    });

    const grouped = new Map<string, DistributionSegment>();
    const rawSegments: DistributionSegment[] = [];

    items.forEach((item, idx) => {
      const m = members[idx];
      if (!m) return;
      const groupName = item.group?.trim();
      if (groupName && !m.isFree) {
        const existing = grouped.get(groupName);
        if (existing) {
          existing.value += m.value;
          existing.members.push(m);
        } else {
          const seg: DistributionSegment = {
            key: `group:${groupName}`,
            name: groupName,
            value: m.value,
            pct: 0,
            color: m.color,
            icon: item.icon?.trim() || 'mdi:folder-outline',
            isFree: false,
            members: [m],
          };
          grouped.set(groupName, seg);
          rawSegments.push(seg);
        }
      } else {
        rawSegments.push({
          key: `ent:${m.entityId}:${idx}`,
          name: m.name,
          value: m.value,
          pct: 0,
          color: m.color,
          icon: m.icon,
          isFree: m.isFree,
          entityId: m.entityId,
          members: [m],
        });
      }
    });

    const usedValue = rawSegments
      .filter((s) => !s.isFree)
      .reduce((acc, s) => acc + s.value, 0);
    const explicitFreeValue = rawSegments
      .filter((s) => s.isFree)
      .reduce((acc, s) => acc + s.value, 0);

    let totalValue = 0;
    if (this._config?.total_entity && this.hass?.states[this._config.total_entity]) {
      totalValue = parseNum(this.hass.states[this._config.total_entity]?.state) ?? 0;
    } else if (typeof this._config?.total === 'number' && this._config.total > 0) {
      totalValue = this._config.total;
    }

    const sumAll = usedValue + explicitFreeValue;
    if (totalValue <= 0) {
      totalValue = sumAll;
    } else if (totalValue < usedValue) {
      totalValue = sumAll > totalValue ? sumAll : usedValue;
    }

    const implicitFree = Math.max(0, totalValue - usedValue - explicitFreeValue);
    const showImplicitFree =
      this._config?.show_free_segment !== false &&
      explicitFreeValue === 0 &&
      implicitFree > 0.0001;

    const segments: DistributionSegment[] = rawSegments.filter((s) => !s.isFree);
    if (explicitFreeValue > 0) {
      rawSegments
        .filter((s) => s.isFree)
        .forEach((s) => segments.push(s));
    } else if (showImplicitFree) {
      segments.push({
        key: 'free:implicit',
        name: this._config?.free_label?.trim() || (isIt ? 'Disponibile' : 'Available'),
        value: implicitFree,
        pct: 0,
        color: 'var(--md-sys-color-surface-container-highest)',
        icon: 'mdi:checkbox-blank-circle-outline',
        isFree: true,
        members: [],
      });
    }

    const denom = totalValue > 0 ? totalValue : Math.max(1, usedValue);
    for (const seg of segments) {
      seg.pct = Math.max(0, Math.min(100, (seg.value / denom) * 100));
    }

    const usedPct = totalValue > 0 ? Math.min(100, Math.round((usedValue / totalValue) * 100)) : 0;
    const warnThresh = this._config?.warn_threshold ?? 85;
    const isWarn = usedPct >= warnThresh;
    const totalText =
      this._config?.total_display?.trim() || formatVal(totalValue, detectedUnit);

    return {
      segments,
      usedValue,
      totalValue,
      freeValue: Math.max(0, totalValue - usedValue),
      usedPct,
      unit: detectedUnit,
      isWarn,
      totalText,
    };
  }

  private async _openPopup(): Promise<void> {
    if (!this._config) return;
    const action = this._config.tap_action ?? 'popup';
    if (action === 'none') return;
    if (action === 'more-info') {
      const firstId = this._normalizeEntities()[0]?.entity;
      if (firstId) this._dispatchMoreInfo(firstId);
      return;
    }

    if (this._popupOpen && this._dialogEl?.open) {
      let isModal = true;
      try {
        isModal = this._dialogEl.matches(':modal');
      } catch {
        // ignore
      }
      if (isModal) return;
      this._popupOpen = false;
    }

    this._popupOpen = true;
    this._isClosing = false;
    await this.updateComplete;

    if (this._dialogEl) {
      openModalDialog(this._dialogEl, this._surfaceEl ?? null, {
        originRect: this._cardEl?.getBoundingClientRect() ?? null,
        onRequestClose: () => this._closePopup(),
        onForceReset: () => {
          this._popupOpen = false;
          this._isClosing = false;
          this._activeSegKey = null;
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
      this._activeSegKey = null;
    });
  }

  private _dispatchMoreInfo(entityId: string): void {
    forceCloseDialog(this._dialogEl, this._surfaceEl ?? null, () => {
      this._popupOpen = false;
      this._isClosing = false;
      this._activeSegKey = null;
    });
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        bubbles: true,
        composed: true,
        detail: { entityId },
      }),
    );
  }

  protected render() {
    if (!this._config) return nothing;
    const isIt = getLocale(this.hass) === 'it';
    const dist = this._computeDistribution();
    const title = this._config.title?.trim() || (isIt ? 'Distribuzione' : 'Distribution');
    const showPct = this._config.show_percentage !== false;
    const showLegend = this._config.show_legend !== false;
    const visibleSegments = dist.segments.filter((s) => s.pct > 0.3);

    return html`
      <ha-card
        class="dist-card is-wide-card ${dist.isWarn ? 'is-warn' : ''} ${this._pressed ? 'is-pressed' : ''}"
        role="button"
        tabindex="0"
        aria-label="${title}, ${dist.usedPct}%"
        @pointerdown=${(e: PointerEvent) => {
          if (e.button !== 0) return;
          this._pressed = true;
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
        @click=${() => void this._openPopup()}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            void this._openPopup();
          }
        }}
      >
        <div class="state-layer" aria-hidden="true"></div>

        <!-- Header Row -->
        <div class="dist-header">
          <div class="dist-avatar ${dist.isWarn ? 'is-warn' : ''}">
            <ha-icon icon=${this._config.icon || 'mdi:chart-donut'}></ha-icon>
          </div>
          <div class="dist-title-col">
            <span class="dist-title">${title}</span>
            <span class="dist-sub">
              ${formatVal(dist.usedValue, dist.unit)} / ${dist.totalText}
            </span>
          </div>
          ${showPct
            ? html`
                <span class="dist-pct-pill ${dist.isWarn ? 'is-warn' : ''}">
                  ${dist.usedPct}%
                </span>
              `
            : nothing}
        </div>

        <!-- M3 Expressive Segmented Bar -->
        <div class="seg-bar" role="img" aria-label=${title}>
          ${visibleSegments.length > 0
            ? visibleSegments.map(
                (seg) => html`
                  <div
                    class="seg-slice ${seg.isFree ? 'is-free' : ''}"
                    style=${styleMap({
                      width: `${seg.pct.toFixed(2)}%`,
                      backgroundColor: seg.color,
                    })}
                    title="${seg.name}: ${formatVal(seg.value, dist.unit)} (${Math.round(seg.pct)}%)"
                  ></div>
                `,
              )
            : html`<div class="seg-slice is-free" style="width: 100%;"></div>`}
        </div>

        <!-- Compact Legend -->
        ${showLegend && dist.segments.length > 0
          ? html`
              <div class="dist-legend">
                ${dist.segments.map(
                  (seg) => html`
                    <div class="legend-item ${seg.isFree ? 'is-free' : ''}">
                      <span
                        class="legend-dot"
                        style=${styleMap({ backgroundColor: seg.color })}
                        aria-hidden="true"
                      ></span>
                      <span class="legend-name">${seg.name}</span>
                      <span class="legend-val">
                        ${showPct ? `${Math.round(seg.pct)}%` : formatVal(seg.value, dist.unit)}
                      </span>
                    </div>
                  `,
                )}
              </div>
            `
          : nothing}
      </ha-card>

      <!-- First-Level M3E Modal Popup -->
      <dialog
        class="m3e-dialog"
        @click=${(e: MouseEvent) => {
          if (e.target === this._dialogEl) this._closePopup();
        }}
        @cancel=${(e: Event) => {
          e.preventDefault();
          this._closePopup();
        }}
        @touchmove=${(e: TouchEvent) => guardDialogTouchMove(e, this._dialogEl)}
      >
        ${this._popupOpen
          ? html`
              <div class="m3e-dialog-surface dist-sheet">
                <header class="dialog-header">
                  <button
                    type="button"
                    class="icon-btn"
                    aria-label=${isIt ? 'Chiudi' : 'Close'}
                    @click=${() => this._closePopup()}
                  >
                    <ha-icon icon="mdi:close"></ha-icon>
                  </button>

                  <div class="dialog-title-wrap">
                    <span class="dialog-title">${title}</span>
                    ${this._config.subtitle?.trim()
                      ? html`<span class="dialog-sub">${this._config.subtitle}</span>`
                      : nothing}
                  </div>
                </header>

                <!-- Hero Capacity Summary -->
                <div class="hero-card ${dist.isWarn ? 'is-warn' : ''}">
                  <div class="hero-top">
                    <div class="hero-nums">
                      <span class="hero-used">${formatVal(dist.usedValue, dist.unit)}</span>
                      <span class="hero-total">/ ${dist.totalText}</span>
                    </div>
                    ${showPct
                      ? html`<span class="hero-pct">${dist.usedPct}%</span>`
                      : nothing}
                  </div>

                  <div class="seg-bar large">
                    ${visibleSegments.map(
                      (seg) => html`
                        <div
                          class="seg-slice ${seg.isFree ? 'is-free' : ''}"
                          style=${styleMap({
                            width: `${seg.pct.toFixed(2)}%`,
                            backgroundColor: seg.color,
                          })}
                        ></div>
                      `,
                    )}
                  </div>
                </div>

                <!-- Segmented Breakdown List -->
                <div class="seg-list">
                  ${dist.segments.map((seg) => {
                    const isExpanded = this._activeSegKey === seg.key && seg.members.length > 1;
                    const clickable = Boolean(seg.entityId) || seg.members.length > 1;
                    return html`
                      <button
                        type="button"
                        class="seg-row ${seg.isFree ? 'is-free' : ''} ${clickable ? 'is-clickable' : ''}"
                        ?disabled=${!clickable}
                        @click=${() => {
                          if (seg.members.length > 1) {
                            this._activeSegKey = isExpanded ? null : seg.key;
                          } else if (seg.entityId) {
                            this._dispatchMoreInfo(seg.entityId);
                          }
                        }}
                      >
                        <div class="seg-row-main">
                          <span
                            class="seg-row-dot"
                            style=${styleMap({ backgroundColor: seg.color })}
                            aria-hidden="true"
                          ></span>
                          <ha-icon .icon=${seg.icon}></ha-icon>
                          <span class="seg-row-name">${seg.name}</span>
                          <span class="seg-row-right">
                            <span class="seg-row-val">${formatVal(seg.value, dist.unit)}</span>
                            ${showPct
                              ? html`<span class="seg-row-pct">${Math.round(seg.pct)}%</span>`
                              : nothing}
                          </span>
                        </div>

                        ${isExpanded
                          ? html`
                              <div class="seg-members">
                                ${seg.members.map(
                                  (m) => html`
                                    <div
                                      class="member-pill"
                                      @click=${(e: Event) => {
                                        e.stopPropagation();
                                        this._dispatchMoreInfo(m.entityId);
                                      }}
                                    >
                                      <span>${m.name}</span>
                                      <strong>${formatVal(m.value, m.unit)}</strong>
                                    </div>
                                  `,
                                )}
                              </div>
                            `
                          : nothing}
                      </button>
                    `;
                  })}
                </div>
              </div>
            `
          : nothing}
      </dialog>
    `;
  }

  static styles = [
    m3eBaseStyles,
    m3eDialogStyles,
    css`
      .dist-card {
        min-height: 92px;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        cursor: pointer;
        outline: none;
      }

      .dist-card:focus-visible,
      .icon-btn:focus-visible,
      .seg-row:focus-visible {
        outline: 2px solid var(--md-sys-color-primary);
        outline-offset: 2px;
      }

      .state-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: currentColor;
        opacity: 0;
        transition: opacity var(--m3e-spring-effects-fast);
      }

      .dist-card:hover > .state-layer {
        opacity: 0.08;
      }

      .dist-card.is-pressed > .state-layer {
        opacity: 0.12;
      }

      .dist-header {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .dist-avatar {
        flex: 0 0 44px;
        width: 44px;
        height: 44px;
        border-radius: 14px;
        display: grid;
        place-items: center;
        background: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
      }

      .dist-avatar.is-warn {
        background: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }

      .dist-avatar ha-icon {
        --mdc-icon-size: 22px;
      }

      .dist-title-col {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .dist-title {
        font-size: 15.5px;
        font-weight: 600;
        line-height: 20px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .dist-sub {
        font-size: 12.5px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant);
        font-variant-numeric: tabular-nums;
      }

      .dist-pct-pill {
        flex: 0 0 auto;
        height: 30px;
        padding: 0 12px;
        border-radius: 9999px;
        background: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
        font-size: 13px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        display: inline-flex;
        align-items: center;
      }

      .dist-pct-pill.is-warn {
        background: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }

      /* M3 Expressive Segmented Bar */
      .seg-bar {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 14px;
        display: flex;
        gap: 3px;
      }

      .seg-bar.large {
        height: 18px;
        gap: 4px;
      }

      .seg-slice {
        height: 100%;
        min-width: 4px;
        border-radius: 3px;
        transition: width var(--m3e-spring-spatial-default);
      }

      .seg-slice:first-child {
        border-top-left-radius: 8px;
        border-bottom-left-radius: 8px;
      }

      .seg-slice:last-child {
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
      }

      .seg-slice.is-free {
        background: var(--md-sys-color-surface-container-highest);
      }

      /* Legend */
      .dist-legend {
        position: relative;
        z-index: 1;
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
      }

      .legend-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant);
        font-variant-numeric: tabular-nums;
      }

      .legend-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .legend-name {
        font-weight: 500;
        color: var(--md-sys-color-on-surface);
      }

      .legend-item.is-free .legend-name {
        color: var(--md-sys-color-on-surface-variant);
      }

      /* Popup */
      .dialog-header {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .icon-btn {
        flex: 0 0 44px;
        width: 44px;
        height: 44px;
        border: 0;
        padding: 0;
        border-radius: 9999px;
        background: transparent;
        color: var(--md-sys-color-on-surface);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          background-color var(--m3e-spring-effects-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .icon-btn:hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }

      .icon-btn:active {
        transform: scale(0.92);
      }

      .dialog-title-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 500;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .dialog-sub {
        font-size: 12px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant);
        opacity: 0.85;
      }

      .hero-card {
        padding: 16px;
        border-radius: 24px;
        background: var(--md-sys-color-surface-container-high);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .hero-card.is-warn {
        background: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }

      .hero-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }

      .hero-nums {
        display: flex;
        align-items: baseline;
        gap: 6px;
        font-variant-numeric: tabular-nums;
      }

      .hero-used {
        font-size: 26px;
        font-weight: 600;
      }

      .hero-total {
        font-size: 14px;
        opacity: 0.78;
      }

      .hero-pct {
        font-size: 18px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }

      .seg-list {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .seg-row {
        appearance: none;
        border: 0;
        width: 100%;
        text-align: left;
        font: inherit;
        padding: 13px 16px;
        border-radius: 4px;
        background: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        display: flex;
        flex-direction: column;
        gap: 8px;
        transition: background-color var(--m3e-spring-effects-fast);
      }

      .seg-row.is-clickable {
        cursor: pointer;
      }

      .seg-row.is-clickable:hover {
        background: var(--md-sys-color-surface-container-highest);
      }

      .seg-row:first-child {
        border-top-left-radius: 20px;
        border-top-right-radius: 20px;
      }

      .seg-row:last-child {
        border-bottom-left-radius: 20px;
        border-bottom-right-radius: 20px;
      }

      .seg-row-main {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .seg-row-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .seg-row-main ha-icon {
        --mdc-icon-size: 18px;
        color: var(--md-sys-color-on-surface-variant);
        flex-shrink: 0;
      }

      .seg-row-name {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 14px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .seg-row-right {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }

      .seg-row-val {
        font-size: 14px;
        font-weight: 600;
      }

      .seg-row-pct {
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .seg-members {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding-left: 20px;
      }

      .member-pill {
        padding: 4px 10px;
        border-radius: 9999px;
        background: var(--md-sys-color-surface);
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-distribution-card': M3EDistributionCard;
  }
}
