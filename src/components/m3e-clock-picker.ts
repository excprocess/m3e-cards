import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { m3eBaseStyles } from '../styles/m3e-tokens';

export type ClockDialMode = 'h' | 'm';

export interface ClockPickerChangeDetail {
  hour: number;
  minute: number;
}

@customElement('m3e-clock-picker')
export class M3EClockPicker extends LitElement {
  @property({ type: Number }) public hour = 7;
  @property({ type: Number }) public minute = 30;
  @property({ type: String }) public mode: ClockDialMode = 'h';

  private _dragging = false;
  private _autoSwitchTimer: number | null = null;

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._autoSwitchTimer !== null) {
      window.clearTimeout(this._autoSwitchTimer);
      this._autoSwitchTimer = null;
    }
  }

  private _emitTime(hour: number, minute: number): void {
    this.hour = hour;
    this.minute = minute;
    this.dispatchEvent(
      new CustomEvent<ClockPickerChangeDetail>('time-changed', {
        detail: { hour, minute },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _setMode(mode: ClockDialMode): void {
    if (this.mode === mode) return;
    this.mode = mode;
    this.dispatchEvent(
      new CustomEvent<{ mode: ClockDialMode }>('mode-changed', {
        detail: { mode },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _updateDialFromPointer(e: PointerEvent, dialEl: HTMLElement, finalize: boolean): void {
    const rect = dialEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    const dist = Math.hypot(dx, dy);

    if (this.mode === 'h') {
      const h12 = Math.round(deg / 30) % 12;
      const isInner = dist < rect.width * 0.32;
      const nextHour = isInner ? (h12 === 0 ? 0 : h12 + 12) : h12 === 0 ? 12 : h12;
      if (nextHour !== this.hour) {
        this._emitTime(nextHour, this.minute);
      }
      if (finalize) {
        if (this._autoSwitchTimer !== null) window.clearTimeout(this._autoSwitchTimer);
        this._autoSwitchTimer = window.setTimeout(() => {
          this._autoSwitchTimer = null;
          this._setMode('m');
        }, 200);
      }
    } else {
      const nextMinute = Math.round(deg / 6) % 60;
      if (nextMinute !== this.minute) {
        this._emitTime(this.hour, nextMinute);
      }
    }
  }

  private _onDialDown = (e: PointerEvent): void => {
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    this._dragging = true;
    this._updateDialFromPointer(e, el, false);
  };

  private _onDialMove = (e: PointerEvent): void => {
    if (!this._dragging) return;
    this._updateDialFromPointer(e, e.currentTarget as HTMLElement, false);
  };

  private _onDialUp = (e: PointerEvent): void => {
    if (!this._dragging) return;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    this._dragging = false;
    this._updateDialFromPointer(e, el, true);
  };

  protected render() {
    const pad = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
    const hour = ((Math.floor(this.hour) % 24) + 24) % 24;
    const minute = ((Math.floor(this.minute) % 60) + 60) % 60;
    const isH = this.mode === 'h';
    const isInner = hour === 0 || hour > 12;
    const handDeg = isH ? (hour % 12) * 30 : minute * 6;
    const handLen = isH ? (isInner ? 62 : 94) : 94;

    const ticks: Array<{ label: string; x: number; y: number; inner: boolean; active: boolean }> =
      [];
    if (isH) {
      for (let i = 0; i < 24; i++) {
        const inner = i === 0 || i > 12;
        const r = inner ? 62 : 94;
        const angle = ((i % 12) / 12) * Math.PI * 2 - Math.PI / 2;
        ticks.push({
          label: i === 0 ? '00' : String(i),
          x: 120 + r * Math.cos(angle),
          y: 120 + r * Math.sin(angle),
          inner,
          active: i === hour,
        });
      }
    } else {
      for (let i = 0; i < 60; i += 5) {
        const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
        ticks.push({
          label: pad(i),
          x: 120 + 94 * Math.cos(angle),
          y: 120 + 94 * Math.sin(angle),
          inner: false,
          active: i === minute,
        });
      }
    }

    return html`
      <div class="clock-picker">
        <div class="dial-header-boxes">
          <button
            type="button"
            class="dial-box ${isH ? 'is-selected' : ''}"
            aria-pressed=${isH ? 'true' : 'false'}
            @click=${() => this._setMode('h')}
          >
            ${pad(hour)}
          </button>
          <span class="dial-sep" aria-hidden="true">:</span>
          <button
            type="button"
            class="dial-box ${!isH ? 'is-selected' : ''}"
            aria-pressed=${!isH ? 'true' : 'false'}
            @click=${() => this._setMode('m')}
          >
            ${pad(minute)}
          </button>
        </div>

        <div
          class="dial-face"
          @pointerdown=${this._onDialDown}
          @pointermove=${this._onDialMove}
          @pointerup=${this._onDialUp}
          @pointercancel=${this._onDialUp}
        >
          <div class="dial-center-dot"></div>
          <div
            class="dial-hand"
            style="height: ${handLen}px; transform: translate(-50%, -100%) rotate(${handDeg}deg);"
          ></div>
          ${ticks.map(
            (t) => html`
              <span
                class="dial-tick ${t.inner ? 'is-inner' : ''} ${t.active ? 'is-active' : ''}"
                style="left: ${t.x.toFixed(1)}px; top: ${t.y.toFixed(1)}px;"
              >
                ${t.label}
              </span>
            `,
          )}
        </div>
      </div>
    `;
  }

  static styles = [
    m3eBaseStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .clock-picker {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        width: 100%;
      }

      .dial-header-boxes {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .dial-box {
        width: 92px;
        height: 70px;
        border: 0;
        border-radius: 18px;
        background: var(--md-sys-color-surface-container-high, #2b2930);
        color: var(--md-sys-color-on-surface, #e6e1e5);
        font-family: inherit;
        font-size: 42px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color 180ms ease,
          color 180ms ease,
          transform 200ms cubic-bezier(0.2, 0, 0, 1);
      }

      .dial-box.is-selected {
        background: var(--md-sys-color-primary-container, #4f378b);
        color: var(--md-sys-color-on-primary-container, #eaddff);
        transform: scale(1.03);
      }

      .dial-sep {
        font-size: 36px;
        font-weight: 600;
        color: var(--md-sys-color-on-surface-variant, #cac4d0);
      }

      .dial-face {
        position: relative;
        width: 240px;
        height: 240px;
        margin: 0 auto;
        border-radius: 120px;
        background: var(--md-sys-color-surface-container-high, #2b2930);
        touch-action: none;
        user-select: none;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .dial-center-dot {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 8px;
        height: 8px;
        border-radius: 4px;
        background: var(--md-sys-color-primary, #d0bcff);
        transform: translate(-50%, -50%);
        z-index: 2;
      }

      .dial-hand {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 2px;
        background: var(--md-sys-color-primary, #d0bcff);
        transform-origin: bottom center;
        transition:
          transform 260ms cubic-bezier(0.05, 0.7, 0.1, 1),
          height 260ms cubic-bezier(0.05, 0.7, 0.1, 1);
        z-index: 1;
      }

      .dial-hand::before {
        content: '';
        position: absolute;
        top: -19px;
        left: 50%;
        width: 38px;
        height: 38px;
        border-radius: 19px;
        background: var(--md-sys-color-primary, #d0bcff);
        transform: translateX(-50%);
      }

      .dial-tick {
        position: absolute;
        width: 34px;
        height: 34px;
        border-radius: 17px;
        display: grid;
        place-items: center;
        font-size: 14px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        color: var(--md-sys-color-on-surface, #e6e1e5);
        transform: translate(-50%, -50%);
        z-index: 3;
        pointer-events: none;
        transition: color 160ms ease;
      }

      .dial-tick.is-inner {
        font-size: 11.5px;
        color: var(--md-sys-color-on-surface-variant, #cac4d0);
      }

      .dial-tick.is-active {
        color: var(--md-sys-color-on-primary, #381e72);
        font-weight: 700;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-clock-picker': M3EClockPicker;
  }
}
