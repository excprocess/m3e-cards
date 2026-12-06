import { LitElement, css, html, nothing, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { m3eBaseStyles } from '../styles/m3e-tokens';
import type { HassEntity, HomeAssistant } from '../types/home-assistant';
import './m3e-loading-indicator';

type LockPhase = 'idle' | 'unlocking' | 'locking' | 'unlocked_hold';
type LockUiState = 'locked' | 'unlocking' | 'locking' | 'unlocked';

@customElement('m3e-lock-popup')
export class M3ELockPopup extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ type: String }) public entityId?: string;
  @property({ type: String }) public doorSensorEntity?: string;

  @state() private _phase: LockPhase = 'idle';
  @state() private _doorOpenedDuringHold = false;

  private _relockTimer: number | null = null;

  private get _isIt(): boolean {
    return String(this.hass?.language ?? 'it').toLowerCase().startsWith('it');
  }

  private get _entity(): HassEntity | undefined {
    const id = this.entityId?.trim();
    return id && this.hass ? this.hass.states[id] : undefined;
  }

  private get _doorSensor(): HassEntity | undefined {
    const id = this.doorSensorEntity?.trim();
    return id && this.hass ? this.hass.states[id] : undefined;
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._clearRelockTimer();
  }

  private _clearRelockTimer(): void {
    if (this._relockTimer !== null) {
      window.clearTimeout(this._relockTimer);
      this._relockTimer = null;
    }
  }

  private _startRelockTimer(): void {
    this._clearRelockTimer();
    this._relockTimer = window.setTimeout(() => {
      this._relockTimer = null;
      if (!this._doorOpenedDuringHold) {
        this._phase = 'idle';
      }
    }, 3000);
  }

  protected willUpdate(_changedProps: PropertyValues): void {
    const door = this._doorSensor;
    if (!door) return;
    if (door.state === 'on') {
      this._doorOpenedDuringHold = true;
      this._clearRelockTimer();
    } else if (door.state === 'off' && this._doorOpenedDuringHold) {
      this._doorOpenedDuringHold = false;
      this._phase = 'idle';
      this._clearRelockTimer();
    }
  }

  private _effectiveState(): LockUiState {
    const ent = this._entity;
    const door = this._doorSensor;
    if (this._phase === 'unlocking' || ent?.state === 'unlocking') return 'unlocking';
    if (this._phase === 'locking' || ent?.state === 'locking') return 'locking';
    if (
      door?.state === 'on' ||
      this._phase === 'unlocked_hold' ||
      (ent?.entity_id.startsWith('lock.') &&
        (ent.state === 'unlocked' || ent.state === 'open'))
    ) {
      return 'unlocked';
    }
    return 'locked';
  }

  private async _callUnlockService(eid: string): Promise<void> {
    if (!this.hass) return;
    const domain = eid.split('.')[0];
    if (domain === 'lock') {
      await this.hass.callService('lock', 'unlock', { entity_id: eid });
    } else if (domain === 'button') {
      await this.hass.callService('button', 'press', { entity_id: eid });
    } else if (domain === 'input_button') {
      await this.hass.callService('input_button', 'press', { entity_id: eid });
    } else if (domain === 'script') {
      await this.hass.callService('script', 'turn_on', { entity_id: eid });
    } else if (domain === 'scene') {
      await this.hass.callService('scene', 'turn_on', { entity_id: eid });
    } else {
      await this.hass.callService('homeassistant', 'turn_on', { entity_id: eid });
    }
  }

  private async _onCircleClick(): Promise<void> {
    if (!this.hass) return;
    const eid = this.entityId?.trim();
    if (!eid) return;

    const uiState = this._effectiveState();
    if (uiState === 'unlocking' || uiState === 'locking') return;

    const doorOpen = this._doorSensor?.state === 'on';

    if (uiState === 'unlocked' && eid.startsWith('lock.') && !doorOpen) {
      this._clearRelockTimer();
      this._phase = 'locking';
      try {
        await Promise.all([
          this.hass.callService('lock', 'lock', { entity_id: eid }),
          new Promise((r) => window.setTimeout(r, 500)),
        ]);
      } finally {
        this._phase = 'idle';
      }
      return;
    }

    if (uiState === 'unlocked') return;

    this._clearRelockTimer();
    this._doorOpenedDuringHold = false;
    this._phase = 'unlocking';

    try {
      await Promise.all([
        this._callUnlockService(eid),
        new Promise((r) => window.setTimeout(r, 650)),
      ]);
      this._phase = 'unlocked_hold';
      if (this._doorSensor?.state === 'on') {
        this._doorOpenedDuringHold = true;
      } else {
        this._startRelockTimer();
      }
    } catch {
      this._phase = 'idle';
    }
  }

  protected render() {
    if (!this.hass) return nothing;
    const it = this._isIt;
    const uiState = this._effectiveState();
    const isBusy = uiState === 'unlocking' || uiState === 'locking';
    const isLockDomain = Boolean(this.entityId?.trim().startsWith('lock.'));
    const doorOpen = this._doorSensor?.state === 'on';

    let hint = '';
    if (uiState === 'locked') {
      hint = it ? 'Tocca per sbloccare' : 'Tap to unlock';
    } else if (uiState === 'unlocked') {
      if (doorOpen) {
        hint = it ? 'Porta aperta' : 'Door open';
      } else if (isLockDomain) {
        hint = it ? 'Tocca per bloccare' : 'Tap to lock';
      }
    }

    const statusLabel =
      uiState === 'unlocking'
        ? it
          ? 'Sblocco in corso'
          : 'Unlocking'
        : uiState === 'locking'
          ? it
            ? 'Blocco in corso'
            : 'Locking'
          : uiState === 'unlocked'
            ? it
              ? 'Sbloccata'
              : 'Unlocked'
            : it
              ? 'Bloccata'
              : 'Locked';

    return html`
      <div class="lock-root">
        <button
          type="button"
          class="lock-circle"
          data-state=${uiState}
          aria-busy=${String(isBusy)}
          aria-label=${statusLabel}
          @click=${() => void this._onCircleClick()}
        >
          ${isBusy
            ? html`<m3e-loading-indicator size="40"></m3e-loading-indicator>`
            : html`
                <ha-icon
                  icon=${uiState === 'unlocked' ? 'mdi:lock-open-variant-outline' : 'mdi:lock'}
                ></ha-icon>
                ${hint ? html`<span class="lock-hint">${hint}</span>` : nothing}
              `}
        </button>

        <p class="lock-status">${statusLabel}</p>
      </div>
    `;
  }

  static styles = [
    m3eBaseStyles,
    css`
      :host {
        display: block;
      }

      .lock-root {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 28px;
        padding: 20px 0 16px;
      }

      .lock-circle {
        width: 240px;
        height: 240px;
        border: 0;
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        background: var(--md-sys-color-secondary-container, #40465c);
        color: var(--md-sys-color-on-secondary-container, #dbe1ff);
        transition:
          transform var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-default),
          color var(--m3e-spring-effects-default);
      }

      .lock-circle[data-state='unlocking'],
      .lock-circle[data-state='locking'],
      .lock-circle[data-state='unlocked'] {
        background: var(--md-sys-color-surface-container-low, #1f1f24);
        color: var(--md-sys-color-on-surface, #e3e2e6);
      }

      .lock-circle[data-state='unlocking'],
      .lock-circle[data-state='locking'] {
        cursor: default;
      }

      .lock-circle:active:not([aria-busy='true']) {
        transform: scale(0.95);
      }

      .lock-circle ha-icon {
        --mdc-icon-size: 36px;
      }

      .lock-hint {
        font-family: inherit;
        font-size: 14px;
        font-weight: 500;
        line-height: 20px;
        letter-spacing: 0.1px;
      }

      .lock-status {
        margin: 0;
        font-size: 24px;
        font-weight: 400;
        line-height: 30px;
        color: var(--md-sys-color-on-surface, #e3e2e6);
        text-align: center;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-lock-popup': M3ELockPopup;
  }
}
