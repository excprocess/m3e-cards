import type { ReactiveController, ReactiveControllerHost } from 'lit';

/**
 * Property key passed to `host.requestUpdate(PENDING_PROP)` when a pending
 * loading indicator transitions visibility. Cards with a strict `shouldUpdate()`
 * Hass Gate MUST include `changedProps.has(PENDING_PROP)`.
 */
export const PENDING_PROP = '__m3ePending';

interface PendingEntry {
  snapshot: string;
  visible: boolean;
  delayTimer: number | null;
  timeoutTimer: number | null;
}

export interface StartPendingOptions {
  /** Anti-flicker delay before showing the indicator (default: 150ms). */
  delayMs?: number;
  /** Safety timeout to auto-clear if HA never confirms (default: 6000ms). */
  timeoutMs?: number;
}

/**
 * Truthful asynchronous action tracker for Home Assistant cards.
 *
 * - Waits `delayMs` (default 150ms) before showing `<m3e-loading-indicator>` so fast
 *   local integrations never flicker.
 * - Clears immediately once `sync(key, currentSnapshot)` observes that Home Assistant
 *   confirmed a state/attribute change, letting the real M3 Expressive morph run.
 * - Auto-clears after `timeoutMs` (default 6000ms) if the device is unreachable.
 */
export class PendingActionController implements ReactiveController {
  private readonly _host: ReactiveControllerHost & {
    requestUpdate(name?: PropertyKey, oldValue?: unknown): void;
  };
  private readonly _entries = new Map<string, PendingEntry>();

  constructor(
    host: ReactiveControllerHost & {
      requestUpdate(name?: PropertyKey, oldValue?: unknown): void;
    },
  ) {
    this._host = host;
    host.addController(this);
  }

  public hostDisconnected(): void {
    this.clearAll();
  }

  /** Starts tracking a stateful action against its pre-action snapshot string. */
  public start(key: string, snapshot: string, opts: StartPendingOptions = {}): void {
    this.clear(key, false);
    const delayMs = opts.delayMs ?? 150;
    const timeoutMs = opts.timeoutMs ?? 6000;

    const entry: PendingEntry = {
      snapshot,
      visible: delayMs <= 0,
      delayTimer: null,
      timeoutTimer: null,
    };

    if (delayMs > 0) {
      entry.delayTimer = window.setTimeout(() => {
        entry.delayTimer = null;
        if (this._entries.get(key) !== entry) return;
        entry.visible = true;
        this._notify();
      }, delayMs);
    }

    entry.timeoutTimer = window.setTimeout(() => {
      entry.timeoutTimer = null;
      if (this._entries.get(key) !== entry) return;
      this.clear(key);
    }, timeoutMs);

    this._entries.set(key, entry);
    if (entry.visible) {
      this._notify();
    }
  }

  /**
   * Brief tactile confirmation for stateless actions (`scene.turn_on`, `button.press`,
   * `script.*`) that have no persistent state transition to wait for.
   */
  public triggerStateless(key: string, durationMs = 650): void {
    this.start(key, '__stateless__', { delayMs: 0, timeoutMs: durationMs });
  }

  /**
   * Call during `updated()` / `shouldUpdate()` with the latest state snapshot for `key`.
   * If the snapshot changed from the pre-action value, clears pending immediately.
   */
  public sync(key: string, currentSnapshot: string): void {
    const entry = this._entries.get(key);
    if (!entry || entry.snapshot === '__stateless__') return;
    if (currentSnapshot !== entry.snapshot) {
      this.clear(key);
    }
  }

  /** Returns `true` when the loading indicator should currently be displayed for `key`. */
  public isPending(key: string): boolean {
    return this._entries.get(key)?.visible === true;
  }

  /** Returns `true` while an action is in-flight (including during the anti-flicker window). */
  public isBusy(key: string): boolean {
    return this._entries.has(key);
  }

  public clear(key: string, notify = true): void {
    const entry = this._entries.get(key);
    if (!entry) return;
    if (entry.delayTimer !== null) window.clearTimeout(entry.delayTimer);
    if (entry.timeoutTimer !== null) window.clearTimeout(entry.timeoutTimer);
    const wasVisible = entry.visible;
    this._entries.delete(key);
    if (notify && wasVisible) {
      this._notify();
    }
  }

  public clearAll(): void {
    for (const entry of this._entries.values()) {
      if (entry.delayTimer !== null) window.clearTimeout(entry.delayTimer);
      if (entry.timeoutTimer !== null) window.clearTimeout(entry.timeoutTimer);
    }
    this._entries.clear();
  }

  private _notify(): void {
    this._host.requestUpdate(PENDING_PROP);
  }
}
