import { LitElement, html, css, nothing, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import type { HassEntity, HomeAssistant, M3ETimerCardConfig } from '../types/home-assistant';
import { m3eBaseStyles } from '../styles/m3e-tokens';
import { PendingActionController, PENDING_PROP } from '../utils/pending-action';
import { getLocale } from '../utils/i18n';
import '../components/m3e-loading-indicator';
import '../editors/m3e-timer-card-editor';

export type TimerSourceKind = 'ha_timer' | 'voice_assist' | 'alexa' | 'google_home';

interface ResolvedTimer {
  id: string;
  entityId: string;
  source: TimerSourceKind;
  /** Assigned timer label (e.g. Alexa timerLabel, Google Home label, Assist name) */
  timerName?: string;
  /** Device or entity friendly name */
  deviceName: string;
  state: 'active' | 'paused' | 'ringing' | 'idle' | 'unavailable';
  durationSec: number;
  remainingSec: number;
  finishesAtMs: number | null;
  nativeControllable: boolean;
}

function parseHmsToSeconds(val?: unknown): number {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return val > 100_000 ? Math.round(val / 1000) : Math.max(0, val);
  }
  if (typeof val !== 'string' || !val.trim()) return 0;
  const trimmed = val.trim();
  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    const n = Number(trimmed);
    return n > 100_000 ? Math.round(n / 1000) : Math.max(0, n);
  }
  const parts = trimmed.split(':').map((n) => Number(n) || 0);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

function formatSeconds(totalSec: number): string {
  const clamped = Math.max(0, Math.ceil(totalSec));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function parseEpochMs(val: unknown): number | null {
  if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
    return val > 1e12 ? val : val * 1000;
  }
  if (typeof val === 'string' && val.trim()) {
    const num = Number(val);
    if (Number.isFinite(num) && num > 1e9) {
      return num > 1e12 ? num : num * 1000;
    }
    const ms = Date.parse(val);
    if (!Number.isNaN(ms)) return ms;
  }
  return null;
}

function cleanDeviceLabel(entity: HassEntity): string {
  const raw = String(entity.attributes.friendly_name || entity.entity_id);
  return raw
    .replace(/\s*(next timer|timers|timer|prossimo timer)\s*$/i, '')
    .trim() || raw;
}

function isAlexaTimerEntity(entity: HassEntity): boolean {
  const id = entity.entity_id.toLowerCase();
  const attrs = entity.attributes;
  return (
    attrs.sorted_active !== undefined ||
    attrs.sorted_all !== undefined ||
    (id.startsWith('sensor.') && id.endsWith('_next_timer'))
  );
}

function isGoogleHomeTimerEntity(entity: HassEntity): boolean {
  const attrs = entity.attributes;
  if (Array.isArray(attrs.timers)) {
    const first = attrs.timers[0] as Record<string, unknown> | undefined;
    if (!first || 'fire_time' in first || 'timer_id' in first || 'local_time_iso' in first) {
      return true;
    }
  }
  const id = entity.entity_id.toLowerCase();
  return id.startsWith('sensor.') && id.endsWith('_timers') && attrs.timers !== undefined;
}

function isVoiceAssistTimerEntity(entity: HassEntity): boolean {
  const id = entity.entity_id.toLowerCase();
  const attrs = entity.attributes;
  if (Array.isArray(attrs.active_timers)) return true;
  if (id.startsWith('assist_satellite.') && (attrs.timers !== undefined || attrs.finishes_at !== undefined)) {
    return true;
  }
  if (
    id.startsWith('sensor.') &&
    (id.includes('assist') || id.includes('voice') || id.includes('satellite')) &&
    (id.includes('timer') || attrs.finishes_at !== undefined || Array.isArray(attrs.timers))
  ) {
    return true;
  }
  return false;
}

@customElement('m3e-timer-card')
export class M3eTimerCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3ETimerCardConfig;
  @state() private _pressed = false;
  @state() private _nowMs = Date.now();
  @state() private _ringingIds: Record<string, number> = {};
  @state() private _selectedTimerId: string | null = null;

  private readonly _pending = new PendingActionController(this);
  private _tickTimer?: number;
  private _ringCleanTimer?: number;
  private _prevStates = new Map<string, { state: string; finishesAtMs: number | null }>();

  public setConfig(config: M3ETimerCardConfig): void {
    if (!config) {
      throw new Error('m3e-timer-card: invalid configuration');
    }
    const hasExplicitEntity = Boolean(
      config.entity?.trim() || (Array.isArray(config.entities) && config.entities.length > 0),
    );
    this._config = {
      tap_action: 'more-info',
      auto_detect: config.auto_detect ?? !hasExplicitEntity,
      include_ha_timers: config.include_ha_timers !== false,
      include_voice_assist: config.include_voice_assist !== false,
      include_alexa: config.include_alexa !== false,
      include_google_home: config.include_google_home !== false,
      ...config,
    };
  }

  public getCardSize(): number {
    return 4;
  }

  public getGridOptions() {
    return {
      columns: 6,
      min_columns: 6,
      rows: 'auto' as const,
      min_rows: 3,
    };
  }

  public static getStubConfig(hass?: HomeAssistant): M3ETimerCardConfig {
    const timerEntity = hass
      ? Object.keys(hass.states).find(
          (id) =>
            id.startsWith('timer.') ||
            id.endsWith('_next_timer') ||
            id.endsWith('_timers'),
        )
      : undefined;
    return {
      type: 'custom:m3e-timer-card',
      entity: timerEntity,
      auto_detect: !timerEntity,
      tap_action: 'more-info',
    };
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement('m3e-timer-card-editor');
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._syncTicker();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopTicker();
    if (this._ringCleanTimer) {
      window.clearTimeout(this._ringCleanTimer);
      this._ringCleanTimer = undefined;
    }
  }

  private _collectWatchedEntityIds(hass: HomeAssistant): string[] {
    if (!this._config) return [];
    const ids = new Set<string>();
    if (this._config.entity?.trim()) ids.add(this._config.entity.trim());
    for (const extra of this._config.entities ?? []) {
      if (extra?.trim()) ids.add(extra.trim());
    }
    if (this._config.auto_detect) {
      for (const [id, ent] of Object.entries(hass.states)) {
        if (this._config.include_ha_timers !== false && id.startsWith('timer.')) {
          ids.add(id);
        } else if (this._config.include_alexa !== false && isAlexaTimerEntity(ent)) {
          ids.add(id);
        } else if (this._config.include_google_home !== false && isGoogleHomeTimerEntity(ent)) {
          ids.add(id);
        } else if (this._config.include_voice_assist !== false && isVoiceAssistTimerEntity(ent)) {
          ids.add(id);
        }
      }
    }
    return Array.from(ids);
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (
      changedProps.has('_config') ||
      changedProps.has('_pressed') ||
      changedProps.has('_nowMs') ||
      changedProps.has('_ringingIds') ||
      changedProps.has('_selectedTimerId') ||
      changedProps.has(PENDING_PROP)
    ) {
      return true;
    }
    if (changedProps.has('hass') && this._config && this.hass) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (!oldHass) return true;
      if (oldHass.language !== this.hass.language) return true;
      const watched = this._collectWatchedEntityIds(this.hass);
      for (const id of watched) {
        if (oldHass.states[id] !== this.hass.states[id]) {
          return true;
        }
      }
      if (this._config.auto_detect) {
        const oldCount = Object.keys(oldHass.states).length;
        const newCount = Object.keys(this.hass.states).length;
        if (oldCount !== newCount) return true;
      }
    }
    return false;
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    if (changedProps.has('hass') || changedProps.has('_config')) {
      const timers = this._resolveAllTimers();
      for (const t of timers) {
        this._pending.sync(`primary:${t.entityId}`, t.state);
        const prev = this._prevStates.get(t.id);
        if (
          prev &&
          prev.state === 'active' &&
          t.state === 'idle' &&
          prev.finishesAtMs !== null &&
          Date.now() >= prev.finishesAtMs - 1500
        ) {
          this._triggerRinging(t.id);
        }
        this._prevStates.set(t.id, { state: t.state, finishesAtMs: t.finishesAtMs });
      }
      this._syncTicker();
    }
  }

  private _isItalian(): boolean {
    const lang = this.hass ? getLocale(this.hass) : 'en';
    return lang.toLowerCase().startsWith('it');
  }

  private _syncTicker(): void {
    const hasActive = this._resolveAllTimers().some((t) => t.state === 'active');
    if (hasActive && !this._tickTimer) {
      this._nowMs = Date.now();
      this._tickTimer = window.setInterval(() => {
        this._nowMs = Date.now();
        const timers = this._resolveAllTimers();
        let stillActive = false;
        for (const t of timers) {
          if (t.state === 'active') {
            if (t.finishesAtMs !== null && this._nowMs >= t.finishesAtMs) {
              this._triggerRinging(t.id);
            } else {
              stillActive = true;
            }
          }
        }
        if (!stillActive) this._stopTicker();
      }, 250);
    } else if (!hasActive && this._tickTimer) {
      this._stopTicker();
    }
  }

  private _stopTicker(): void {
    if (this._tickTimer) {
      window.clearInterval(this._tickTimer);
      this._tickTimer = undefined;
    }
  }

  private _triggerRinging(timerId: string): void {
    const expires = Date.now() + 15_000;
    this._ringingIds = { ...this._ringingIds, [timerId]: expires };
    if (this._ringCleanTimer) window.clearTimeout(this._ringCleanTimer);
    this._ringCleanTimer = window.setTimeout(() => {
      const now = Date.now();
      const next: Record<string, number> = {};
      for (const [k, exp] of Object.entries(this._ringingIds)) {
        if (exp > now) next[k] = exp;
      }
      this._ringingIds = next;
    }, 15_200);
  }

  private _isRingingId(timerId: string): boolean {
    const exp = this._ringingIds[timerId];
    return typeof exp === 'number' && exp > Date.now();
  }

  /* =========================================================================
     MULTI-SOURCE TIMER PARSERS (HA Native, Voice Assist, Alexa, Google Home)
     ========================================================================= */
  private _parseEntityTimers(entity: HassEntity): ResolvedTimer[] {
    const nowMs = this._nowMs;
    const deviceName = cleanDeviceLabel(entity);
    const attrs = entity.attributes;

    // 1. Native Home Assistant `timer.*`
    if (entity.entity_id.startsWith('timer.')) {
      const st = String(entity.state ?? 'unavailable').toLowerCase();
      const durationSec = Math.max(1, parseHmsToSeconds(attrs.duration));
      const id = `ha:${entity.entity_id}`;

      if (st === 'unavailable' || st === 'unknown') {
        return [{
          id,
          entityId: entity.entity_id,
          source: 'ha_timer',
          deviceName,
          state: 'unavailable',
          durationSec,
          remainingSec: durationSec,
          finishesAtMs: null,
          nativeControllable: true,
        }];
      }

      if (st === 'active') {
        const finishesAtMs = parseEpochMs(attrs.finishes_at);
        const rem =
          finishesAtMs !== null
            ? Math.max(0, (finishesAtMs - nowMs) / 1000)
            : parseHmsToSeconds(attrs.remaining);
        return [{
          id,
          entityId: entity.entity_id,
          source: 'ha_timer',
          deviceName,
          state: this._isRingingId(id) ? 'ringing' : 'active',
          durationSec: Math.max(durationSec, rem),
          remainingSec: rem,
          finishesAtMs,
          nativeControllable: true,
        }];
      }

      if (st === 'paused') {
        const rem = parseHmsToSeconds(attrs.remaining ?? attrs.paused_remaining);
        return [{
          id,
          entityId: entity.entity_id,
          source: 'ha_timer',
          deviceName,
          state: 'paused',
          durationSec: Math.max(durationSec, rem),
          remainingSec: rem,
          finishesAtMs: null,
          nativeControllable: true,
        }];
      }

      return [{
        id,
        entityId: entity.entity_id,
        source: 'ha_timer',
        deviceName,
        state: this._isRingingId(id) ? 'ringing' : 'idle',
        durationSec,
        remainingSec: this._isRingingId(id) ? 0 : durationSec,
        finishesAtMs: null,
        nativeControllable: true,
      }];
    }

    // 2. Alexa Media Player (`sorted_active` JSON/array or next_timer timestamp)
    if (isAlexaTimerEntity(entity)) {
      const out: ResolvedTimer[] = [];
      let rawList: unknown = attrs.sorted_active;
      if (typeof rawList === 'string' && rawList.trim()) {
        try {
          rawList = JSON.parse(rawList);
        } catch {
          rawList = [];
        }
      }
      if (Array.isArray(rawList)) {
        for (const entry of rawList) {
          let rawId = '';
          let obj: Record<string, unknown> | null = null;
          if (Array.isArray(entry) && entry.length >= 2 && typeof entry[1] === 'object') {
            rawId = String(entry[0] ?? '');
            obj = entry[1] as Record<string, unknown>;
          } else if (entry && typeof entry === 'object') {
            obj = entry as Record<string, unknown>;
            rawId = String(obj.id ?? obj.triggerTime ?? out.length);
          }
          if (!obj) continue;
          const status = String(obj.status ?? '').toUpperCase();
          if (status !== 'ON' && status !== 'PAUSED') continue;

          const triggerMs = parseEpochMs(obj.triggerTime);
          const origDurSec = Math.max(1, Math.round(Number(obj.originalDurationInMillis || 0) / 1000));
          const timerLabel = typeof obj.timerLabel === 'string' && obj.timerLabel.trim()
            ? obj.timerLabel.trim()
            : undefined;
          const id = `alexa:${entity.entity_id}:${rawId}`;

          if (status === 'PAUSED') {
            const remSec = Math.max(0, Math.round(Number(obj.remainingTime || 0) / 1000));
            out.push({
              id,
              entityId: entity.entity_id,
              source: 'alexa',
              timerName: timerLabel,
              deviceName,
              state: 'paused',
              durationSec: Math.max(origDurSec, remSec, 1),
              remainingSec: remSec,
              finishesAtMs: null,
              nativeControllable: false,
            });
          } else if (triggerMs !== null) {
            const remSec = Math.max(0, (triggerMs - nowMs) / 1000);
            const ringing = remSec <= 0 || this._isRingingId(id);
            out.push({
              id,
              entityId: entity.entity_id,
              source: 'alexa',
              timerName: timerLabel,
              deviceName,
              state: ringing ? 'ringing' : 'active',
              durationSec: Math.max(origDurSec, remSec, 1),
              remainingSec: ringing ? 0 : remSec,
              finishesAtMs: triggerMs,
              nativeControllable: false,
            });
          }
        }
      }
      // Fallback: entity.state is a future ISO timestamp
      if (out.length === 0) {
        const stateMs = parseEpochMs(entity.state);
        if (stateMs !== null && stateMs > nowMs - 15_000) {
          const remSec = Math.max(0, (stateMs - nowMs) / 1000);
          const id = `alexa:${entity.entity_id}:state`;
          out.push({
            id,
            entityId: entity.entity_id,
            source: 'alexa',
            deviceName,
            state: remSec <= 0 ? 'ringing' : 'active',
            durationSec: Math.max(1, remSec),
            remainingSec: remSec,
            finishesAtMs: stateMs,
            nativeControllable: false,
          });
        }
      }
      return out;
    }

    // 3. Google Home (`leikoilja/ha-google-home` `attributes.timers`)
    if (isGoogleHomeTimerEntity(entity)) {
      const out: ResolvedTimer[] = [];
      const list = Array.isArray(attrs.timers) ? (attrs.timers as Array<Record<string, unknown>>) : [];
      for (const item of list) {
        const st = String(item.status ?? '').toLowerCase();
        if (st === 'none' || st === 'inactive') continue;
        const fireMs =
          parseEpochMs(item.fire_time) ??
          parseEpochMs(item.local_time_iso) ??
          parseEpochMs(item.local_time);
        const durSec = Math.max(1, parseHmsToSeconds(item.duration));
        const label =
          typeof item.label === 'string' && item.label.trim() ? item.label.trim() : undefined;
        const id = `ghome:${entity.entity_id}:${String(item.timer_id ?? fireMs ?? out.length)}`;

        if (st === 'ringing' || this._isRingingId(id)) {
          out.push({
            id,
            entityId: entity.entity_id,
            source: 'google_home',
            timerName: label,
            deviceName,
            state: 'ringing',
            durationSec: durSec,
            remainingSec: 0,
            finishesAtMs: fireMs,
            nativeControllable: false,
          });
        } else if (st === 'paused') {
          const rem = parseHmsToSeconds(item.remaining ?? item.duration);
          out.push({
            id,
            entityId: entity.entity_id,
            source: 'google_home',
            timerName: label,
            deviceName,
            state: 'paused',
            durationSec: Math.max(durSec, rem, 1),
            remainingSec: rem,
            finishesAtMs: null,
            nativeControllable: false,
          });
        } else if (fireMs !== null) {
          const rem = Math.max(0, (fireMs - nowMs) / 1000);
          out.push({
            id,
            entityId: entity.entity_id,
            source: 'google_home',
            timerName: label,
            deviceName,
            state: rem <= 0 ? 'ringing' : 'active',
            durationSec: Math.max(durSec, rem, 1),
            remainingSec: rem,
            finishesAtMs: fireMs,
            nativeControllable: false,
          });
        }
      }
      return out;
    }

    // 4. Home Assistant Voice Assistant / Assist Satellite native timers
    if (isVoiceAssistTimerEntity(entity)) {
      const out: ResolvedTimer[] = [];
      const arr = Array.isArray(attrs.active_timers)
        ? (attrs.active_timers as Array<Record<string, unknown>>)
        : Array.isArray(attrs.timers)
          ? (attrs.timers as Array<Record<string, unknown>>)
          : [];
      for (const item of arr) {
        const finishesMs =
          parseEpochMs(item.finishes_at) ??
          parseEpochMs(item.finish_time) ??
          (typeof item.seconds_left === 'number' ? nowMs + item.seconds_left * 1000 : null);
        const totalSec = Math.max(
          1,
          parseHmsToSeconds(item.total_seconds ?? item.start_seconds ?? item.duration),
        );
        const name =
          (typeof item.name === 'string' && item.name.trim()) ||
          (typeof item.label === 'string' && item.label.trim()) ||
          undefined;
        const id = `assist:${entity.entity_id}:${String(item.id ?? finishesMs ?? out.length)}`;
        const isPaused = item.is_active === false || String(item.status ?? '').toLowerCase() === 'paused';
        const remSec = isPaused
          ? parseHmsToSeconds(item.seconds_left ?? item.remaining)
          : finishesMs !== null
            ? Math.max(0, (finishesMs - nowMs) / 1000)
            : 0;
        out.push({
          id,
          entityId: entity.entity_id,
          source: 'voice_assist',
          timerName: name,
          deviceName,
          state: isPaused ? 'paused' : remSec <= 0 ? 'ringing' : 'active',
          durationSec: Math.max(totalSec, remSec, 1),
          remainingSec: remSec,
          finishesAtMs: isPaused ? null : finishesMs,
          nativeControllable: false,
        });
      }
      if (out.length === 0) {
        const finishesMs = parseEpochMs(attrs.finishes_at) ?? parseEpochMs(entity.state);
        if (finishesMs !== null && finishesMs > nowMs - 15_000) {
          const remSec = Math.max(0, (finishesMs - nowMs) / 1000);
          const durSec = Math.max(1, parseHmsToSeconds(attrs.duration ?? attrs.total_seconds), remSec);
          const name =
            (typeof attrs.timer_name === 'string' && attrs.timer_name.trim()) ||
            (typeof attrs.name === 'string' && attrs.name.trim()) ||
            undefined;
          const id = `assist:${entity.entity_id}:single`;
          out.push({
            id,
            entityId: entity.entity_id,
            source: 'voice_assist',
            timerName: name,
            deviceName,
            state: remSec <= 0 ? 'ringing' : 'active',
            durationSec: durSec,
            remainingSec: remSec,
            finishesAtMs: finishesMs,
            nativeControllable: false,
          });
        }
      }
      return out;
    }

    return [];
  }

  private _resolveAllTimers(): ResolvedTimer[] {
    if (!this.hass || !this._config) return [];
    const watched = this._collectWatchedEntityIds(this.hass);
    const all: ResolvedTimer[] = [];

    for (const id of watched) {
      const ent = this.hass.states[id];
      if (!ent) continue;
      const parsed = this._parseEntityTimers(ent);
      all.push(...parsed);
    }

    // Priority sort: ringing -> active (soonest first) -> paused -> idle -> unavailable
    const rank = (s: ResolvedTimer['state']) =>
      s === 'ringing' ? 0 : s === 'active' ? 1 : s === 'paused' ? 2 : s === 'idle' ? 3 : 4;

    all.sort((a, b) => {
      const rDiff = rank(a.state) - rank(b.state);
      if (rDiff !== 0) return rDiff;
      if (a.state === 'active' && b.state === 'active') {
        return a.remainingSec - b.remainingSec;
      }
      return 0;
    });

    return all;
  }

  private _hasCustomAction(): boolean {
    return Boolean(
      this._config?.custom_action_entity?.trim() || this._config?.custom_action_service?.trim(),
    );
  }

  private _applyPlaceholders(obj: unknown, timer: ResolvedTimer | null): unknown {
    if (typeof obj === 'string') {
      return obj
        .replace(/\{\{entity_id\}\}/g, timer?.entityId ?? this._config?.entity ?? '')
        .replace(/\{\{timer_name\}\}/g, timer?.timerName ?? timer?.deviceName ?? '')
        .replace(/\{\{device_name\}\}/g, timer?.deviceName ?? '');
    }
    if (Array.isArray(obj)) return obj.map((v) => this._applyPlaceholders(v, timer));
    if (obj && typeof obj === 'object') {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(obj)) {
        out[k] = this._applyPlaceholders(v, timer);
      }
      return out;
    }
    return obj;
  }

  private async _executeCustomAction(timer: ResolvedTimer | null): Promise<void> {
    if (!this.hass || !this._config) return;
    this._pending.triggerStateless('custom', 1000);
    try {
      const svcRaw = this._config.custom_action_service?.trim();
      const targetEnt = this._config.custom_action_entity?.trim();
      if (svcRaw && svcRaw.includes('.')) {
        const [domain, service] = svcRaw.split('.', 2);
        const data = (this._applyPlaceholders(
          this._config.custom_action_data ?? {},
          timer,
        ) as Record<string, unknown>) || {};
        if (targetEnt && !data.entity_id) data.entity_id = targetEnt;
        await this.hass.callService(domain, service, data);
      } else if (targetEnt) {
        const domain = targetEnt.split('.')[0];
        if (domain === 'button' || domain === 'input_button') {
          await this.hass.callService(domain, 'press', { entity_id: targetEnt });
        } else if (domain === 'script' || domain === 'scene') {
          await this.hass.callService(domain, 'turn_on', { entity_id: targetEnt });
        } else if (domain === 'automation') {
          await this.hass.callService('automation', 'trigger', { entity_id: targetEnt });
        } else {
          await this.hass.callService('homeassistant', 'toggle', { entity_id: targetEnt });
        }
      }
    } finally {
      this._pending.clear('custom');
    }
  }

  private _handlePointerDown = (e: PointerEvent): void => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, [role="button"]')) return;
    this._pressed = true;
  };

  private _handlePointerRelease = (): void => {
    if (this._pressed) this._pressed = false;
  };

  private _handleCardClick = (e: MouseEvent, activeTimer: ResolvedTimer | null): void => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, [role="button"]')) return;
    if (!this._config || !this.hass) return;

    const action = this._config.tap_action ?? 'more-info';
    if (action === 'none') return;

    if (action === 'toggle') {
      void this._handlePrimaryAction(e, activeTimer);
      return;
    }

    const targetEntityId = activeTimer?.entityId || this._config.entity;
    if (!targetEntityId) return;
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        bubbles: true,
        composed: true,
        detail: { entityId: targetEntityId },
      }),
    );
  };

  private _handlePrimaryAction = async (
    e: Event,
    timer: ResolvedTimer | null,
  ): Promise<void> => {
    e.stopPropagation();
    if (!this.hass || !this._config || !timer) return;

    if (timer.state === 'ringing' && !this._hasCustomAction() && !timer.nativeControllable) {
      const next = { ...this._ringingIds };
      delete next[timer.id];
      this._ringingIds = next;
      return;
    }

    // For Alexa / Google Home / Voice Assist (or explicit custom action override)
    if (!timer.nativeControllable || this._hasCustomAction()) {
      if (this._hasCustomAction()) {
        await this._executeCustomAction(timer);
      }
      return;
    }

    if (this._isRingingId(timer.id)) {
      const next = { ...this._ringingIds };
      delete next[timer.id];
      this._ringingIds = next;
      return;
    }

    this._pending.start(`primary:${timer.entityId}`, timer.state);
    if (timer.state === 'active') {
      await this.hass.callService('timer', 'cancel', { entity_id: timer.entityId });
    } else {
      await this.hass.callService('timer', 'start', { entity_id: timer.entityId });
    }
  };

  private _formatFinishTime(ms: number): string {
    const locale = this.hass ? getLocale(this.hass) : undefined;
    return new Date(ms).toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  private _sourceIcon(source: TimerSourceKind, isRinging: boolean, isActive: boolean): string {
    if (isRinging) return 'mdi:bell-ring-outline';
    if (source === 'alexa') return 'mdi:alpha-a-circle-outline';
    if (source === 'google_home') return 'mdi:google-assistant';
    if (source === 'voice_assist') return 'mdi:microphone-outline';
    return isActive ? 'mdi:timer-sand' : 'mdi:timer-outline';
  }

  protected render() {
    if (!this._config) return nothing;
    const it = this._isItalian();
    const allTimers = this._resolveAllTimers();
    const activeMulti = allTimers.filter(
      (t) => t.state === 'active' || t.state === 'ringing' || t.state === 'paused',
    );

    const selected =
      (this._selectedTimerId && allTimers.find((t) => t.id === this._selectedTimerId)) ||
      allTimers[0] ||
      null;

    const state = selected?.state ?? 'idle';
    const isUnavailable = state === 'unavailable';
    const isActive = state === 'active';
    const isPaused = state === 'paused';
    const isRinging = state === 'ringing';
    const hasCustomAction = this._hasCustomAction();
    const showActionBtn = Boolean(
      selected && (selected.nativeControllable || hasCustomAction || isRinging),
    );

    // Display assigned timer name prominently if present!
    const title = selected?.timerName
      ? selected.timerName
      : this._config.name ||
        selected?.deviceName ||
        this._config.entity ||
        'Timer';

    const icon =
      this._config.icon ||
      (selected ? this._sourceIcon(selected.source, isRinging, isActive) : 'mdi:timer-outline');

    const durationSec = selected?.durationSec ?? 1;
    const remainingSec = selected?.remainingSec ?? 0;
    const progress = !selected
      ? 0
      : isUnavailable || isRinging
        ? 0
        : state === 'idle'
          ? 1
          : Math.min(1, Math.max(0, remainingSec / Math.max(1, durationSec)));

    const radius = 47;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - progress);

    let statusLabel = it ? 'Pronto' : 'Ready';
    if (!selected) statusLabel = it ? 'Nessun timer' : 'No timers';
    else if (isUnavailable) statusLabel = it ? 'Non disponibile' : 'Unavailable';
    else if (isRinging) statusLabel = it ? 'Scaduto' : 'Time’s up';
    else if (isActive) statusLabel = it ? 'In corso' : 'Running';
    else if (isPaused) statusLabel = it ? 'In pausa' : 'Paused';

    const sourceTag =
      selected?.timerName && selected.deviceName ? `${selected.deviceName} · ` : '';

    let footerText = '';
    if (!selected) {
      footerText = it
        ? 'In ascolto su HA, Assist, Alexa e Google Home'
        : 'Listening on HA, Assist, Alexa & Google Home';
    } else if (isUnavailable) {
      footerText = it ? 'Entità offline' : 'Entity offline';
    } else if (isRinging) {
      footerText = it
        ? `${sourceTag}Durata ${formatSeconds(durationSec)} · Completato`
        : `${sourceTag}Duration ${formatSeconds(durationSec)} · Completed`;
    } else if (isActive && selected.finishesAtMs !== null) {
      footerText = it
        ? `${sourceTag}Termina alle ${this._formatFinishTime(selected.finishesAtMs)} · ${formatSeconds(durationSec)}`
        : `${sourceTag}Ends at ${this._formatFinishTime(selected.finishesAtMs)} · ${formatSeconds(durationSec)}`;
    } else if (isPaused) {
      footerText = it
        ? `${sourceTag}In pausa · Durata ${formatSeconds(durationSec)}`
        : `${sourceTag}Paused · Duration ${formatSeconds(durationSec)}`;
    } else {
      footerText = it
        ? `${sourceTag}Durata predefinita · ${formatSeconds(durationSec)}`
        : `${sourceTag}Preset duration · ${formatSeconds(durationSec)}`;
    }

    const useCustom = Boolean(selected && (!selected.nativeControllable || hasCustomAction) && hasCustomAction);
    const actionIcon = useCustom
      ? this._config.custom_action_icon || 'mdi:stop-circle-outline'
      : isRinging
        ? 'mdi:stop'
        : isActive
          ? 'mdi:close'
          : 'mdi:play';
    const actionLabel = useCustom
      ? this._config.custom_action_label || (it ? 'Interrompi' : 'Stop')
      : isRinging
        ? it
          ? 'Ferma'
          : 'Stop'
        : isActive
          ? it
            ? 'Annulla'
            : 'Cancel'
          : it
            ? 'Avvia'
            : 'Start';

    const isPending =
      this._pending.isPending('custom') ||
      (selected ? this._pending.isPending(`primary:${selected.entityId}`) : false);

    const cardClasses = {
      'timer-root': true,
      'is-active': isActive,
      'is-paused': isPaused,
      'is-ringing': isRinging,
      'is-unavailable': isUnavailable,
      'is-pressed': this._pressed,
      'is-wide-card': Boolean(this._config.wide),
    };

    return html`
      <ha-card
        class=${classMap(cardClasses)}
        @pointerdown=${this._handlePointerDown}
        @pointerup=${this._handlePointerRelease}
        @pointerleave=${this._handlePointerRelease}
        @pointercancel=${this._handlePointerRelease}
        @click=${(e: MouseEvent) => this._handleCardClick(e, selected)}
      >
        <div class="state-layer" aria-hidden="true"></div>

        <!-- Google Home Upcoming-inspired Header -->
        <div class="header">
          <div class="title-wrap">
            <ha-icon class="leading-icon" .icon=${icon}></ha-icon>
            <span class="title">${title}</span>
          </div>
          <span class="status-chip">${statusLabel}</span>
        </div>

        <!-- Google Clock Circular Countdown + Single M3 Action -->
        <div class="body ${showActionBtn ? '' : 'is-centered'}">
          <div class="ring-container">
            <svg class="ring-svg" viewBox="0 0 112 112" aria-hidden="true">
              <circle class="ring-track" cx="56" cy="56" r=${radius}></circle>
              <circle
                class="ring-progress"
                cx="56"
                cy="56"
                r=${radius}
                stroke-dasharray=${circumference.toFixed(2)}
                stroke-dashoffset=${dashOffset.toFixed(2)}
              ></circle>
            </svg>
            <div class="readout">
              <span class="time-value">
                ${!selected || isUnavailable ? '--:--' : formatSeconds(remainingSec)}
              </span>
              ${selected && (isActive || isPaused)
                ? html`<span class="duration-sub">/ ${formatSeconds(durationSec)}</span>`
                : nothing}
            </div>
          </div>

          ${showActionBtn
            ? html`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${isUnavailable}
                  aria-label=${actionLabel}
                  @click=${(e: Event) => this._handlePrimaryAction(e, selected)}
                >
                  ${isPending
                    ? html`<m3e-loading-indicator size="22" variant="default"></m3e-loading-indicator>`
                    : html`<ha-icon .icon=${actionIcon}></ha-icon>`}
                  <span class="action-label">${actionLabel}</span>
                </button>
              `
            : nothing}
        </div>

        <!-- Multi-Timer Switcher Chips (when 2+ timers are active across sources) -->
        ${activeMulti.length > 1
          ? html`
              <div class="multi-strip">
                ${activeMulti.map((t) => {
                  const isSel = selected?.id === t.id;
                  const chipLabel = t.timerName || t.deviceName;
                  return html`
                    <button
                      type="button"
                      class="timer-pill ${isSel ? 'is-selected' : ''}"
                      @click=${(e: Event) => {
                        e.stopPropagation();
                        this._selectedTimerId = t.id;
                      }}
                    >
                      <span class="pill-name">${chipLabel}</span>
                      <span class="pill-time">${formatSeconds(t.remainingSec)}</span>
                    </button>
                  `;
                })}
              </div>
            `
          : nothing}

        <!-- Google Home Upcoming-inspired Bottom Metadata -->
        <div class="footer">${footerText}</div>
      </ha-card>
    `;
  }

  static styles = [
    m3eBaseStyles,
    css`
      :host {
        display: block;
        height: auto;
      }

      ha-card.timer-root {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 184px;
        padding: 16px 18px;
        box-sizing: border-box;
        overflow: hidden;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        color: var(--md-sys-color-on-surface);
        transition:
          transform var(--m3e-spring-spatial-fast, 350ms cubic-bezier(0.2, 0, 0, 1)),
          background-color var(--m3e-spring-effects-default, 250ms cubic-bezier(0.2, 0, 0, 1)),
          color var(--m3e-spring-effects-default, 250ms cubic-bezier(0.2, 0, 0, 1));
      }

      ha-card.timer-root.is-active {
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }

      ha-card.timer-root.is-ringing {
        background-color: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
        animation: m3e-ring-pulse 1.1s var(--m3e-spring-effects-default, ease-in-out) infinite alternate;
      }

      @keyframes m3e-ring-pulse {
        from {
          transform: scale(1);
        }
        to {
          transform: scale(1.012);
        }
      }

      ha-card.timer-root.is-pressed {
        transform: scale(var(--m3e-press-scale-tile, 0.965));
      }

      ha-card.timer-root.is-wide-card.is-pressed {
        transform: scale(var(--m3e-press-scale-card, 0.978));
      }

      .state-layer {
        position: absolute;
        inset: 0;
        background: transparent;
        pointer-events: none;
        transition: background-color var(--m3e-spring-effects-fast, 150ms cubic-bezier(0.2, 0, 0, 1));
      }

      @media (hover: hover) {
        ha-card.timer-root:hover .state-layer {
          background-color: color-mix(in srgb, currentColor 8%, transparent);
        }
      }

      ha-card.timer-root.is-pressed .state-layer {
        background-color: color-mix(in srgb, currentColor 12%, transparent);
      }

      .header {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .title-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .leading-icon {
        --mdc-icon-size: 22px;
        flex-shrink: 0;
        color: var(--md-sys-color-primary);
      }

      ha-card.is-active .leading-icon {
        color: var(--md-sys-color-on-primary-container);
      }

      ha-card.is-ringing .leading-icon {
        color: var(--md-sys-color-on-error-container);
      }

      .title {
        font-size: var(--md-sys-typescale-title-medium-size, 15.5px);
        font-weight: 600;
        line-height: 20px;
        letter-spacing: 0.15px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .status-chip {
        flex-shrink: 0;
        padding: 3px 10px;
        border-radius: var(--md-sys-shape-corner-full, 9999px);
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.2px;
        background-color: var(--md-sys-color-surface-container-highest);
        color: var(--md-sys-color-on-surface-variant);
      }

      ha-card.is-active .status-chip {
        background-color: color-mix(in srgb, var(--md-sys-color-on-primary-container) 14%, transparent);
        color: var(--md-sys-color-on-primary-container);
      }

      ha-card.is-paused .status-chip {
        background-color: var(--md-sys-color-tertiary-container);
        color: var(--md-sys-color-on-tertiary-container);
      }

      ha-card.is-ringing .status-chip {
        background-color: var(--md-sys-color-error);
        color: var(--md-sys-color-on-error);
      }

      .body {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin: 10px 0;
      }

      .body.is-centered {
        justify-content: center;
      }

      .ring-container {
        position: relative;
        width: 112px;
        height: 112px;
        flex-shrink: 0;
        display: grid;
        place-items: center;
      }

      .ring-svg {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
      }

      .ring-track {
        fill: none;
        stroke: var(--md-sys-color-surface-container-highest);
        stroke-width: 7;
      }

      ha-card.is-active .ring-track {
        stroke: color-mix(in srgb, var(--md-sys-color-on-primary-container) 18%, transparent);
      }

      ha-card.is-ringing .ring-track {
        stroke: color-mix(in srgb, var(--md-sys-color-on-error-container) 22%, transparent);
      }

      .ring-progress {
        fill: none;
        stroke: var(--md-sys-color-primary);
        stroke-width: 7;
        stroke-linecap: round;
        transition:
          stroke-dashoffset 240ms linear,
          stroke var(--m3e-spring-effects-default, 250ms cubic-bezier(0.2, 0, 0, 1));
      }

      ha-card.is-paused .ring-progress {
        stroke: var(--md-sys-color-tertiary);
      }

      ha-card.is-ringing .ring-progress {
        stroke: var(--md-sys-color-error);
      }

      .readout {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }

      .time-value {
        font-size: 22px;
        font-weight: 600;
        line-height: 1.1;
        letter-spacing: -0.3px;
        font-variant-numeric: tabular-nums;
      }

      .duration-sub {
        margin-top: 2px;
        font-size: 11px;
        font-weight: 500;
        opacity: 0.78;
        font-variant-numeric: tabular-nums;
      }

      .action-btn {
        appearance: none;
        border: none;
        outline: none;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        min-width: 76px;
        height: 68px;
        padding: 0 16px;
        border-radius: var(--md-sys-shape-corner-large-increased, 20px);
        background-color: var(--md-sys-color-primary);
        color: var(--md-sys-color-on-primary);
        font-family: inherit;
        transition:
          border-radius var(--m3e-spring-spatial-default, 500ms cubic-bezier(0.2, 0, 0, 1)),
          transform var(--m3e-spring-spatial-fast, 350ms cubic-bezier(0.2, 0, 0, 1)),
          background-color var(--m3e-spring-effects-default, 250ms cubic-bezier(0.2, 0, 0, 1)),
          color var(--m3e-spring-effects-default, 250ms cubic-bezier(0.2, 0, 0, 1));
      }

      .action-btn ha-icon {
        --mdc-icon-size: 24px;
      }

      .action-label {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.2px;
      }

      ha-card.is-active .action-btn {
        border-radius: var(--md-sys-shape-corner-full, 9999px);
        background-color: var(--md-sys-color-on-primary-container);
        color: var(--md-sys-color-primary-container);
      }

      ha-card.is-ringing .action-btn {
        border-radius: var(--md-sys-shape-corner-full, 9999px);
        background-color: var(--md-sys-color-error);
        color: var(--md-sys-color-on-error);
      }

      .action-btn:active:not(:disabled) {
        transform: scale(0.93);
      }

      .action-btn:disabled {
        opacity: 0.38;
        cursor: not-allowed;
      }

      /* Multi-timer switcher pills */
      .multi-strip {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        margin-bottom: 8px;
      }

      .multi-strip::-webkit-scrollbar {
        display: none;
      }

      .timer-pill {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border: 0;
        border-radius: 9999px;
        background: color-mix(in srgb, currentColor 10%, transparent);
        color: inherit;
        font: inherit;
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        font-variant-numeric: tabular-nums;
      }

      .timer-pill.is-selected {
        background: color-mix(in srgb, currentColor 22%, transparent);
        font-weight: 600;
      }

      .pill-name {
        max-width: 110px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .footer {
        position: relative;
        z-index: 1;
        font-size: 13px;
        font-weight: 500;
        line-height: 17px;
        color: var(--md-sys-color-on-surface-variant);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      ha-card.is-active .footer {
        color: var(--md-sys-color-on-primary-container);
        opacity: 0.88;
      }

      ha-card.is-ringing .footer {
        color: var(--md-sys-color-on-error-container);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-timer-card': M3eTimerCard;
  }
}
