import { LitElement, html, css, nothing, PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import type { HassEntity, HomeAssistant, M3EAlarmCardConfig } from '../types/home-assistant';
import { m3eBaseStyles, m3eDialogStyles } from '../styles/m3e-tokens';
import { openModalDialog, closeModalDialog, forceCloseDialog } from '../utils/dialog-motion';
import { guardDialogTouchMove } from '../utils/scroll-lock';
import { PendingActionController, PENDING_PROP } from '../utils/pending-action';
import { getLocale } from '../utils/i18n';
import '../components/m3e-loading-indicator';
import '../editors/m3e-alarm-card-editor';

interface ResolvedAlarm {
  id: string;
  alarmId: string;
  sensorEntityId: string;
  mediaPlayerId: string;
  deviceName: string;
  label?: string;
  timeText: string;
  sortMinutes: number;
  recurrenceText: string;
  isRecurring: boolean;
  enabled: boolean;
  snoozed: boolean;
}

function isAlexaAlarmSensor(entity: HassEntity, hass?: HomeAssistant): boolean {
  const id = entity.entity_id.toLowerCase();
  if (!id.startsWith('sensor.')) return false;
  const attrs = entity.attributes;
  // Exclude Android Companion App / WearOS next_alarm sensors
  if ('Package' in attrs || 'Time in Milliseconds' in attrs || 'Local Time' in attrs) {
    return false;
  }
  if (attrs.sorted_all !== undefined || attrs.sorted_active !== undefined) {
    return id.includes('alarm');
  }
  // Allow unavailable/unknown AMP *_next_alarm sensors ONLY if a sibling media_player.* exists
  if (id.endsWith('_next_alarm') && hass) {
    const slug = id.slice('sensor.'.length, -'_next_alarm'.length);
    return Boolean(hass.states[`media_player.${slug}`]);
  }
  return false;
}

function resolveMediaPlayerId(hass: HomeAssistant, sensorId: string): string {
  const base = sensorId.replace(/^sensor\./, '').replace(/_next_alarm$/i, '');
  const candidate = `media_player.${base}`;
  if (hass.states[candidate]) return candidate;
  // Fallback: match any media_player sharing the slug prefix
  const match = Object.keys(hass.states).find(
    (k) => k.startsWith('media_player.') && k.slice('media_player.'.length) === base,
  );
  return match ?? candidate;
}

function cleanAlarmDeviceName(entity: HassEntity): string {
  const raw = String(entity.attributes.friendly_name || entity.entity_id);
  return raw.replace(/\s*(next alarm|prossima sveglia|alarm|sveglia)\s*$/i, '').trim() || raw;
}

function formatRecurrence(pattern: unknown, originalDate: unknown, isIt: boolean): { text: string; recurring: boolean } {
  const p = typeof pattern === 'string' ? pattern.trim().toUpperCase() : '';
  if (p) {
    if (p === 'P1D') return { text: isIt ? 'Ogni giorno' : 'Every day', recurring: true };
    if (p === 'XXXX-WD') return { text: isIt ? 'Lun–Ven' : 'Weekdays', recurring: true };
    if (p === 'XXXX-WE') return { text: isIt ? 'Sab–Dom' : 'Weekends', recurring: true };
    const dayMapIt: Record<string, string> = {
      '1': 'Lun', '2': 'Mar', '3': 'Mer', '4': 'Gio', '5': 'Ven', '6': 'Sab', '7': 'Dom',
      MO: 'Lun', TU: 'Mar', WE: 'Mer', TH: 'Gio', FR: 'Ven', SA: 'Sab', SU: 'Dom',
    };
    const dayMapEn: Record<string, string> = {
      '1': 'Mon', '2': 'Tue', '3': 'Wed', '4': 'Thu', '5': 'Fri', '6': 'Sat', '7': 'Sun',
      MO: 'Mon', TU: 'Tue', WE: 'Wed', TH: 'Thu', FR: 'Fri', SA: 'Sat', SU: 'Sun',
    };
    const m = p.match(/WXX-([1-7])/);
    if (m) {
      return { text: (isIt ? dayMapIt : dayMapEn)[m[1]] ?? p, recurring: true };
    }
    return { text: p, recurring: true };
  }
  if (typeof originalDate === 'string' && originalDate.trim()) {
    return { text: originalDate.trim(), recurring: false };
  }
  return { text: isIt ? 'Una volta' : 'Once', recurring: false };
}

function parseAlarmTime(originalTime: unknown, triggerTime: unknown): { text: string; minutes: number } {
  if (typeof originalTime === 'string' && originalTime.includes(':')) {
    const parts = originalTime.split(':');
    const hh = Math.max(0, Math.min(23, Number(parts[0]) || 0));
    const mm = Math.max(0, Math.min(59, Number(parts[1]) || 0));
    return {
      text: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`,
      minutes: hh * 60 + mm,
    };
  }
  if (typeof triggerTime === 'number' && Number.isFinite(triggerTime) && triggerTime > 0) {
    const d = new Date(triggerTime > 1e12 ? triggerTime : triggerTime * 1000);
    const hh = d.getHours();
    const mm = d.getMinutes();
    return {
      text: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`,
      minutes: hh * 60 + mm,
    };
  }
  return { text: '--:--', minutes: 9999 };
}

@customElement('m3e-alarm-card')
export class M3EAlarmCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3EAlarmCardConfig;
  @state() private _pressedId: string | null = null;

  // Popup state
  @state() private _popupOpen = false;
  @state() private _isClosing = false;
  @state() private _popupMode: 'detail' | 'create' = 'detail';
  @state() private _popupAlarm: ResolvedAlarm | null = null;
  @state() private _confirmDeleteId: string | null = null;
  @state() private _createHour = 7;
  @state() private _createMinute = 30;
  @state() private _createDays: string[] = [];
  @state() private _createAlarmType: 'default' | 'music' = 'default';
  @state() private _createMusicProvider = '';
  @state() private _createMusicEntity = '';
  @state() private _createTargetPlayer = '';
  @state() private _saving = false;

  @query('dialog.m3e-dialog') private _dialogEl?: HTMLDialogElement;
  @query('.m3e-dialog-surface') private _surfaceEl?: HTMLElement;
  @query('.alarm-carousel') private _trackEl?: HTMLDivElement;

  private readonly _pending = new PendingActionController(this);
  private _dragActive = false;
  private _dragMoved = false;
  private _dragStartX = 0;
  private _dragScrollLeft = 0;

  public setConfig(config: M3EAlarmCardConfig): void {
    if (!config) {
      throw new Error('m3e-alarm-card: invalid configuration');
    }
    const hasExplicit = Boolean(
      config.entity?.trim() || (Array.isArray(config.entities) && config.entities.length > 0),
    );
    this._config = {
      tap_action: 'popup',
      auto_detect: config.auto_detect ?? !hasExplicit,
      show_disabled: config.show_disabled !== false,
      ...config,
    };
  }

  public getCardSize(): number {
    return 4;
  }

  public getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: 'auto' as const,
      min_rows: 3,
    };
  }

  public static getStubConfig(hass?: HomeAssistant): M3EAlarmCardConfig {
    const alarmSensor = hass
      ? Object.keys(hass.states).find((id) => id.startsWith('sensor.') && id.endsWith('_next_alarm'))
      : undefined;
    return {
      type: 'custom:m3e-alarm-card',
      entity: alarmSensor,
      auto_detect: true,
      show_disabled: true,
      tap_action: 'popup',
    };
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement('m3e-alarm-card-editor');
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    forceCloseDialog(this._dialogEl, this._surfaceEl ?? null, () => {
      this._popupOpen = false;
      this._isClosing = false;
    });
  }

  private get _isIt(): boolean {
    const lang = this.hass ? getLocale(this.hass) : 'en';
    return lang.toLowerCase().startsWith('it');
  }

  private _collectWatchedSensors(hass: HomeAssistant): string[] {
    if (!this._config) return [];
    const ids = new Set<string>();
    if (this._config.entity?.trim()) ids.add(this._config.entity.trim());
    for (const extra of this._config.entities ?? []) {
      if (extra?.trim()) ids.add(extra.trim());
    }
    if (this._config.auto_detect) {
      for (const [id, ent] of Object.entries(hass.states)) {
        if (isAlexaAlarmSensor(ent, hass)) ids.add(id);
      }
    }
    return Array.from(ids);
  }

  private _getAlexaPlayers(): Array<{ entityId: string; name: string }> {
    if (!this.hass) return [];
    const sensors = this._collectWatchedSensors(this.hass);
    const seen = new Map<string, string>();
    for (const sid of sensors) {
      const ent = this.hass.states[sid];
      if (!ent || !isAlexaAlarmSensor(ent, this.hass)) continue;
      const mpId = resolveMediaPlayerId(this.hass, sid);
      if (this.hass.states[mpId] && !seen.has(mpId)) {
        seen.set(mpId, cleanAlarmDeviceName(ent));
      }
    }
    return Array.from(seen.entries()).map(([entityId, name]) => ({ entityId, name }));
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (
      changedProps.has('_config') ||
      changedProps.has('_pressedId') ||
      changedProps.has('_popupOpen') ||
      changedProps.has('_isClosing') ||
      changedProps.has('_popupMode') ||
      changedProps.has('_popupAlarm') ||
      changedProps.has('_confirmDeleteId') ||
      changedProps.has('_createHour') ||
      changedProps.has('_createMinute') ||
      changedProps.has('_createDays') ||
      changedProps.has('_createAlarmType') ||
      changedProps.has('_createMusicProvider') ||
      changedProps.has('_createMusicEntity') ||
      changedProps.has('_createTargetPlayer') ||
      changedProps.has('_saving') ||
      changedProps.has(PENDING_PROP)
    ) {
      return true;
    }
    if (changedProps.has('hass') && this._config && this.hass && !this._isClosing) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (!oldHass) return true;
      if (oldHass.language !== this.hass.language) return true;
      for (const id of this._collectWatchedSensors(this.hass)) {
        if (oldHass.states[id] !== this.hass.states[id]) return true;
      }
    }
    return false;
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    if (changedProps.has('hass') || changedProps.has('_config')) {
      const alarms = this._resolveAllAlarms();
      for (const a of alarms) {
        this._pending.sync(`toggle:${a.id}`, String(a.enabled));
      }
      if (this._popupOpen && this._popupAlarm) {
        const refreshed = alarms.find((a) => a.id === this._popupAlarm!.id);
        if (refreshed) this._popupAlarm = refreshed;
      }
    }
  }

  private _parseRawAlarmList(raw: unknown): Array<[string, Record<string, unknown>]> {
    let parsed: unknown = raw;
    if (typeof parsed === 'string' && parsed.trim()) {
      try {
        parsed = JSON.parse(parsed);
      } catch {
        return [];
      }
    }
    if (!Array.isArray(parsed)) return [];
    const out: Array<[string, Record<string, unknown>]> = [];
    for (const entry of parsed) {
      if (Array.isArray(entry) && entry.length >= 2 && entry[1] && typeof entry[1] === 'object') {
        out.push([String(entry[0] ?? ''), entry[1] as Record<string, unknown>]);
      } else if (entry && typeof entry === 'object') {
        const obj = entry as Record<string, unknown>;
        out.push([String(obj.id ?? ''), obj]);
      }
    }
    return out;
  }

  private _resolveAllAlarms(): ResolvedAlarm[] {
    if (!this.hass || !this._config) return [];
    const isIt = this._isIt;
    const showDisabled = this._config.show_disabled !== false;
    const sensors = this._collectWatchedSensors(this.hass);
    const map = new Map<string, ResolvedAlarm>();

    for (const sid of sensors) {
      const ent = this.hass.states[sid];
      if (!ent) continue;
      const mpId = resolveMediaPlayerId(this.hass, sid);
      const deviceName = cleanAlarmDeviceName(ent);

      // Combine sorted_all (contains enabled + disabled alarms) and sorted_active
      const rawEntries = [
        ...this._parseRawAlarmList(ent.attributes.sorted_all),
        ...this._parseRawAlarmList(ent.attributes.sorted_active),
      ];

      for (const [rawId, obj] of rawEntries) {
        const alarmId = rawId || String(obj.id ?? '');
        if (!alarmId) continue;
        const typeStr = String(obj.type ?? 'Alarm').toLowerCase();
        if (typeStr && typeStr !== 'alarm' && typeStr !== 'musicalarm') continue;

        const status = String(obj.status ?? 'OFF').toUpperCase();
        const enabled = status === 'ON' || status === 'SNOOZED';
        const snoozed = status === 'SNOOZED';
        if (!enabled && !showDisabled) continue;

        const { text: timeText, minutes: sortMinutes } = parseAlarmTime(
          obj.originalTime,
          obj.triggerTime,
        );
        const rec = formatRecurrence(obj.recurringPattern, obj.originalDate, isIt);
        const label =
          typeof obj.alarmLabel === 'string' && obj.alarmLabel.trim()
            ? obj.alarmLabel.trim()
            : undefined;
        const key = `${sid}:${alarmId}`;

        map.set(key, {
          id: key,
          alarmId,
          sensorEntityId: sid,
          mediaPlayerId: mpId,
          deviceName,
          label,
          timeText,
          sortMinutes,
          recurrenceText: rec.text,
          isRecurring: rec.recurring,
          enabled,
          snoozed,
        });
      }
    }

    const list = Array.from(map.values());
    list.sort((a, b) => {
      if (a.enabled !== b.enabled) return a.enabled ? -1 : 1;
      return a.sortMinutes - b.sortMinutes;
    });
    return list;
  }

  /* =========================================================================
     ALEXA MEDIA PLAYER NATIVE ALARM ACTIONS
     ========================================================================= */
  private async _toggleAlarm(e: Event, alarm: ResolvedAlarm): Promise<void> {
    e.stopPropagation();
    if (!this.hass) return;
    const service = alarm.enabled ? 'disable_alarm' : 'enable_alarm';
    this._pending.start(`toggle:${alarm.id}`, String(alarm.enabled));
    await this.hass.callService('alexa_media', service, {
      entity_id: alarm.mediaPlayerId,
      alarm_id: alarm.alarmId,
    });
  }

  private async _skipNextAlarm(alarm: ResolvedAlarm): Promise<void> {
    if (!this.hass) return;
    this._pending.triggerStateless(`skip:${alarm.id}`, 1200);
    await this.hass.callService('alexa_media', 'skip_next_alarm', {
      entity_id: alarm.mediaPlayerId,
      alarm_id: alarm.alarmId,
    });
  }

  private async _deleteAlarm(alarm: ResolvedAlarm): Promise<void> {
    if (!this.hass) return;
    if (this._confirmDeleteId !== alarm.id) {
      this._confirmDeleteId = alarm.id;
      return;
    }
    this._pending.triggerStateless(`delete:${alarm.id}`, 1200);
    try {
      await this.hass.callService('alexa_media', 'delete_alarm', {
        entity_id: alarm.mediaPlayerId,
        alarm_id: alarm.alarmId,
      });
      this._confirmDeleteId = null;
      this._closePopup();
    } finally {
      this._pending.clear(`delete:${alarm.id}`);
    }
  }

  private _toggleCreateDay(day: string): void {
    const presets = new Set(['everyday', 'weekdays', 'weekends', 'today', 'tomorrow']);
    if (presets.has(day)) {
      this._createDays = this._createDays.includes(day) ? [] : [day];
      return;
    }
    const base = this._createDays.filter((d) => !presets.has(d));
    if (base.includes(day)) {
      this._createDays = base.filter((d) => d !== day);
    } else {
      this._createDays = [...base, day];
    }
  }

  private async _createAlarm(): Promise<void> {
    if (!this.hass || this._saving) return;
    const target = this._createTargetPlayer || this._getAlexaPlayers()[0]?.entityId;
    if (!target) return;
    const pad = (n: number) => String(n).padStart(2, '0');
    const timeStr = `${pad(this._createHour)}:${pad(this._createMinute)}:00`;
    const payload: Record<string, unknown> = {
      entity_id: target,
      time: timeStr,
    };
    if (this._createDays.length > 0) {
      payload.days = [...this._createDays];
    }
    if (this._createAlarmType === 'music') {
      payload.alarm_type = 'music';
      if (this._createMusicProvider.trim()) {
        payload.music_provider = this._createMusicProvider.trim();
      }
      if (this._createMusicEntity.trim()) {
        payload.music_entity = this._createMusicEntity.trim();
      }
    }
    this._saving = true;
    try {
      await this.hass.callService('alexa_media', 'create_alarm', payload);
      this._closePopup();
    } finally {
      this._saving = false;
    }
  }

  /* =========================================================================
     POPUP & CAROUSEL GESTURES
     ========================================================================= */
  private async _openPopup(
    mode: 'detail' | 'create',
    alarm?: ResolvedAlarm | null,
    originRect?: DOMRect,
  ): Promise<void> {
    if (this._popupOpen && this._dialogEl?.open) {
      try {
        if (this._dialogEl.matches(':modal')) return;
      } catch {
        // ignore
      }
      this._popupOpen = false;
    }
    this._popupMode = mode;
    this._popupAlarm = alarm ?? null;
    this._confirmDeleteId = null;
    if (mode === 'create') {
      const players = this._getAlexaPlayers();
      this._createTargetPlayer = alarm?.mediaPlayerId || players[0]?.entityId || '';
      this._createDays = [];
      this._createAlarmType = 'default';
      this._createMusicProvider = '';
      this._createMusicEntity = '';
    }
    this._popupOpen = true;
    this._isClosing = false;
    await this.updateComplete;
    if (this._dialogEl) {
      openModalDialog(this._dialogEl, this._surfaceEl ?? null, {
        originRect,
        onRequestClose: () => this._closePopup(),
        onForceReset: () => {
          this._popupOpen = false;
          this._isClosing = false;
        },
      });
    }
  }

  private _closePopup(): void {
    if (!this._dialogEl || this._isClosing) return;
    this._isClosing = true;
    this._confirmDeleteId = null;
    closeModalDialog(this._dialogEl, this._surfaceEl ?? null, () => {
      this._popupOpen = false;
      this._isClosing = false;
    });
  }

  private _stepCreate(field: 'h' | 'm', delta: number): void {
    if (field === 'h') {
      this._createHour = (this._createHour + delta + 24) % 24;
    } else {
      this._createMinute = (this._createMinute + delta + 60) % 60;
    }
  }

  private _onTrackMouseDown = (e: MouseEvent): void => {
    if (!this._trackEl || e.button !== 0) return;
    if ((e.target as HTMLElement)?.closest('button')) return;
    this._dragActive = true;
    this._dragMoved = false;
    this._dragStartX = e.pageX - this._trackEl.offsetLeft;
    this._dragScrollLeft = this._trackEl.scrollLeft;
  };

  private _onTrackMouseMove = (e: MouseEvent): void => {
    if (!this._dragActive || !this._trackEl) return;
    const x = e.pageX - this._trackEl.offsetLeft;
    const walk = x - this._dragStartX;
    if (Math.abs(walk) > 6) {
      this._dragMoved = true;
      e.preventDefault();
      this._trackEl.scrollLeft = this._dragScrollLeft - walk;
    }
  };

  private _onTrackMouseUp = (): void => {
    this._dragActive = false;
  };

  private _handleCardClick(e: MouseEvent, alarm: ResolvedAlarm): void {
    if (this._dragMoved) {
      this._dragMoved = false;
      return;
    }
    if ((e.target as HTMLElement)?.closest('button')) return;
    const action = this._config?.tap_action ?? 'popup';
    if (action === 'none') return;
    if (action === 'more-info') {
      this.dispatchEvent(
        new CustomEvent('hass-more-info', {
          bubbles: true,
          composed: true,
          detail: { entityId: alarm.sensorEntityId },
        }),
      );
      return;
    }
    const rect = (e.currentTarget as HTMLElement | null)?.getBoundingClientRect();
    void this._openPopup('detail', alarm, rect);
  }

  private _renderAlarmTile(alarm: ResolvedAlarm, isSingleFull: boolean) {
    const it = this._isIt;
    const isPending = this._pending.isPending(`toggle:${alarm.id}`);
    const title = alarm.label || alarm.deviceName;
    const statusLabel = alarm.snoozed
      ? it
        ? 'Posticipata'
        : 'Snoozed'
      : alarm.enabled
        ? it
          ? 'Attiva'
          : 'Active'
        : it
          ? 'Disattiva'
          : 'Off';

    const cardClasses = {
      'alarm-root': true,
      'is-active': alarm.enabled,
      'is-pressed': this._pressedId === alarm.id,
      'is-wide-card': isSingleFull,
    };

    return html`
      <div class="carousel-slide ${isSingleFull ? 'is-full' : 'is-half'}">
        <ha-card
          class=${classMap(cardClasses)}
          @pointerdown=${(e: PointerEvent) => {
            if ((e.target as HTMLElement)?.closest('button')) return;
            this._pressedId = alarm.id;
          }}
          @pointerup=${() => {
            this._pressedId = null;
          }}
          @pointerleave=${() => {
            this._pressedId = null;
          }}
          @click=${(e: MouseEvent) => this._handleCardClick(e, alarm)}
        >
          <div class="state-layer" aria-hidden="true"></div>

          <div class="header">
            <div class="title-wrap">
              <ha-icon
                class="leading-icon"
                icon=${alarm.enabled ? 'mdi:alarm' : 'mdi:alarm-off'}
              ></ha-icon>
              <span class="title">${title}</span>
            </div>
            <span class="status-chip">${statusLabel}</span>
          </div>

          <div class="body">
            <div class="clock-col">
              <span class="alarm-time">${alarm.timeText}</span>
              <span class="alarm-recurrence">${alarm.recurrenceText}</span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked=${String(alarm.enabled)}
              aria-label=${alarm.enabled
                ? it
                  ? 'Disattiva sveglia'
                  : 'Disable alarm'
                : it
                  ? 'Attiva sveglia'
                  : 'Enable alarm'}
              class=${classMap({ 'm3-switch': true, checked: alarm.enabled })}
              @click=${(e: Event) => this._toggleAlarm(e, alarm)}
            >
              <span class="m3-switch-thumb">
                ${isPending
                  ? html`<m3e-loading-indicator size="14"></m3e-loading-indicator>`
                  : nothing}
              </span>
            </button>
          </div>

          <div class="footer">
            ${alarm.label ? alarm.deviceName : 'Alexa'}
          </div>
        </ha-card>
      </div>
    `;
  }

  private _renderAddSlide(it: boolean) {
    return html`
      <div class="carousel-slide is-add-slot">
        <button
          type="button"
          class="transparent-add-btn"
          title=${it ? 'Nuova sveglia Alexa' : 'New Alexa alarm'}
          aria-label=${it ? 'Nuova sveglia Alexa' : 'New Alexa alarm'}
          @click=${(e: MouseEvent) => {
            if (this._dragMoved) {
              this._dragMoved = false;
              return;
            }
            const rect = (e.currentTarget as HTMLElement | null)?.getBoundingClientRect();
            void this._openPopup('create', null, rect);
          }}
        >
          <span class="add-fab-circle">
            <ha-icon icon="mdi:plus"></ha-icon>
          </span>
        </button>
      </div>
    `;
  }

  private _renderEmptySlide(it: boolean) {
    return html`
      <div class="carousel-slide is-half">
        <ha-card class="alarm-root empty-alarm-card">
          <div class="header">
            <div class="title-wrap">
              <ha-icon class="leading-icon" icon="mdi:alarm"></ha-icon>
              <span class="title">${this._config?.name || (it ? 'Sveglie' : 'Alarms')}</span>
            </div>
            <span class="status-chip">${it ? 'Vuoto' : 'Empty'}</span>
          </div>
          <div class="body">
            <div class="clock-col">
              <span class="alarm-time">--:--</span>
              <span class="alarm-recurrence">
                ${it ? 'Nessuna sveglia' : 'No alarms found'}
              </span>
            </div>
          </div>
          <div class="footer">Alexa Media Player</div>
        </ha-card>
      </div>
    `;
  }

  private _renderPopup() {
    const it = this._isIt;
    const isCreate = this._popupMode === 'create' || !this._popupAlarm;
    const alarm = this._popupAlarm;
    const players = this._getAlexaPlayers();
    const pad = (n: number) => String(n).padStart(2, '0');

    return html`
      <dialog
        class="m3e-dialog"
        @cancel=${(e: Event) => {
          e.preventDefault();
          this._closePopup();
        }}
        @click=${(e: MouseEvent) => {
          if (e.target === this._dialogEl) this._closePopup();
        }}
      >
        <div
          class="m3e-dialog-surface alarm-sheet"
          @touchmove=${(e: TouchEvent) => guardDialogTouchMove(e, this._dialogEl)}
        >
          <header class="sheet-header">
            <button
              type="button"
              class="icon-circle-btn"
              aria-label=${it ? 'Chiudi' : 'Close'}
              @click=${() => this._closePopup()}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>

            <div class="sheet-title-col">
              <span class="sheet-title">
                ${isCreate
                  ? it
                    ? 'Nuova sveglia'
                    : 'New alarm'
                  : alarm?.label || alarm?.deviceName || (it ? 'Sveglia' : 'Alarm')}
              </span>
              <span class="sheet-subtitle">
                ${isCreate
                  ? 'Alexa Media Player'
                  : `${alarm?.deviceName ?? ''} · ${alarm?.recurrenceText ?? ''}`}
              </span>
            </div>

            <span class="header-spacer"></span>
          </header>

          ${isCreate
            ? html`
                <div class="hms-picker">
                  <div class="hms-column">
                    <button
                      type="button"
                      class="hms-cap is-top"
                      @click=${() => this._stepCreate('h', 1)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>
                    </button>
                    <div class="hms-readout">
                      <input
                        type="number"
                        inputmode="numeric"
                        class="hms-input"
                        min="0"
                        max="23"
                        .value=${pad(this._createHour)}
                        @change=${(e: Event) => {
                          this._createHour = Math.max(
                            0,
                            Math.min(23, Number((e.target as HTMLInputElement).value) || 0),
                          );
                        }}
                      />
                      <span class="hms-unit">${it ? 'Ore' : 'Hours'}</span>
                    </div>
                    <button
                      type="button"
                      class="hms-cap is-bottom"
                      @click=${() => this._stepCreate('h', -1)}
                    >
                      <ha-icon icon="mdi:minus"></ha-icon>
                    </button>
                  </div>

                  <span class="hms-sep">:</span>

                  <div class="hms-column">
                    <button
                      type="button"
                      class="hms-cap is-top"
                      @click=${() => this._stepCreate('m', 1)}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>
                    </button>
                    <div class="hms-readout">
                      <input
                        type="number"
                        inputmode="numeric"
                        class="hms-input"
                        min="0"
                        max="59"
                        .value=${pad(this._createMinute)}
                        @change=${(e: Event) => {
                          this._createMinute = Math.max(
                            0,
                            Math.min(59, Number((e.target as HTMLInputElement).value) || 0),
                          );
                        }}
                      />
                      <span class="hms-unit">Min</span>
                    </div>
                    <button
                      type="button"
                      class="hms-cap is-bottom"
                      @click=${() => this._stepCreate('m', -1)}
                    >
                      <ha-icon icon="mdi:minus"></ha-icon>
                    </button>
                  </div>
                </div>

                <div class="settings-card">
                  <div class="field-row">
                    <span class="field-label">${it ? 'Ripetizione' : 'Repeat'}</span>
                    <div class="device-chips">
                      ${(
                        [
                          { id: '', label: it ? 'Una volta' : 'Once' },
                          { id: 'everyday', label: it ? 'Ogni giorno' : 'Every day' },
                          { id: 'weekdays', label: it ? 'Lun–Ven' : 'Weekdays' },
                          { id: 'weekends', label: it ? 'Weekend' : 'Weekends' },
                        ] as const
                      ).map((preset) => {
                        const selected =
                          preset.id === ''
                            ? this._createDays.length === 0
                            : this._createDays.includes(preset.id);
                        return html`
                          <button
                            type="button"
                            class="device-chip ${selected ? 'is-selected' : ''}"
                            @click=${() => {
                              this._createDays = preset.id ? [preset.id] : [];
                            }}
                          >
                            ${preset.label}
                          </button>
                        `;
                      })}
                    </div>
                    <div class="weekday-row">
                      ${(
                        [
                          { id: 'mon', it: 'L', en: 'M' },
                          { id: 'tue', it: 'M', en: 'T' },
                          { id: 'wed', it: 'M', en: 'W' },
                          { id: 'thu', it: 'G', en: 'T' },
                          { id: 'fri', it: 'V', en: 'F' },
                          { id: 'sat', it: 'S', en: 'S' },
                          { id: 'sun', it: 'D', en: 'S' },
                        ] as const
                      ).map((d) => {
                        const active = this._createDays.includes(d.id);
                        return html`
                          <button
                            type="button"
                            class="day-circle ${active ? 'is-selected' : ''}"
                            @click=${() => this._toggleCreateDay(d.id)}
                          >
                            ${it ? d.it : d.en}
                          </button>
                        `;
                      })}
                    </div>
                  </div>

                  ${players.length > 0
                    ? html`
                        <div class="field-row">
                          <span class="field-label">${it ? 'Dispositivo Echo' : 'Echo device'}</span>
                          <div class="device-chips">
                            ${players.map(
                              (p) => html`
                                <button
                                  type="button"
                                  class="device-chip ${this._createTargetPlayer === p.entityId ? 'is-selected' : ''}"
                                  @click=${() => {
                                    this._createTargetPlayer = p.entityId;
                                  }}
                                >
                                  ${p.name}
                                </button>
                              `,
                            )}
                          </div>
                        </div>
                      `
                    : nothing}

                  <div class="field-row">
                    <span class="field-label">${it ? 'Tipo sveglia' : 'Alarm type'}</span>
                    <div class="device-chips">
                      <button
                        type="button"
                        class="device-chip ${this._createAlarmType === 'default' ? 'is-selected' : ''}"
                        @click=${() => {
                          this._createAlarmType = 'default';
                        }}
                      >
                        ${it ? 'Predefinita' : 'Default'}
                      </button>
                      <button
                        type="button"
                        class="device-chip ${this._createAlarmType === 'music' ? 'is-selected' : ''}"
                        @click=${() => {
                          this._createAlarmType = 'music';
                        }}
                      >
                        ${it ? 'Musica' : 'Music'}
                      </button>
                    </div>
                  </div>

                  ${this._createAlarmType === 'music'
                    ? html`
                        <label class="field-row">
                          <span class="field-label">${it ? 'Provider musicale' : 'Music provider'}</span>
                          <input
                            type="text"
                            class="m3-input"
                            .value=${this._createMusicProvider}
                            placeholder="Spotify, Amazon Music, TuneIn..."
                            @input=${(e: InputEvent) => {
                              this._createMusicProvider = (e.target as HTMLInputElement).value;
                            }}
                          />
                        </label>
                        <label class="field-row">
                          <span class="field-label">${it ? 'Stazione / Brano' : 'Station / Content'}</span>
                          <input
                            type="text"
                            class="m3-input"
                            .value=${this._createMusicEntity}
                            placeholder=${it ? 'Nome playlist o stazione' : 'Playlist or station name'}
                            @input=${(e: InputEvent) => {
                              this._createMusicEntity = (e.target as HTMLInputElement).value;
                            }}
                          />
                        </label>
                      `
                    : nothing}
                </div>

                <button
                  type="button"
                  class="m3-pill-btn is-primary"
                  ?disabled=${this._saving || (!this._createTargetPlayer && players.length === 0)}
                  @click=${() => this._createAlarm()}
                >
                  ${this._saving
                    ? html`<m3e-loading-indicator size="20"></m3e-loading-indicator>`
                    : html`<ha-icon icon="mdi:alarm-check"></ha-icon>`}
                  <span>${it ? 'Crea sveglia' : 'Create alarm'}</span>
                </button>
              `
            : alarm
              ? html`
                  <div class="detail-hero">
                    <span class="detail-clock">${alarm.timeText}</span>
                    <span class="detail-sub">${alarm.recurrenceText}</span>
                  </div>

                  <div class="detail-actions">
                    <button
                      type="button"
                      class="m3-pill-btn ${alarm.enabled ? 'is-tonal' : 'is-primary'}"
                      @click=${(e: Event) => this._toggleAlarm(e, alarm)}
                    >
                      <ha-icon icon=${alarm.enabled ? 'mdi:alarm-off' : 'mdi:alarm-check'}></ha-icon>
                      <span>
                        ${alarm.enabled
                          ? it
                            ? 'Disattiva'
                            : 'Disable'
                          : it
                            ? 'Attiva'
                            : 'Enable'}
                      </span>
                    </button>

                    ${alarm.enabled && alarm.isRecurring
                      ? html`
                          <button
                            type="button"
                            class="m3-squircle-btn"
                            @click=${() => this._skipNextAlarm(alarm)}
                          >
                            <ha-icon icon="mdi:skip-next"></ha-icon>
                            <span>${it ? 'Salta prossima' : 'Skip next'}</span>
                          </button>
                        `
                      : nothing}

                    <button
                      type="button"
                      class="m3-squircle-btn is-danger"
                      @click=${() => this._deleteAlarm(alarm)}
                    >
                      <ha-icon icon="mdi:delete-outline"></ha-icon>
                      <span>
                        ${this._confirmDeleteId === alarm.id
                          ? it
                            ? 'Conferma eliminazione'
                            : 'Confirm delete'
                          : it
                            ? 'Elimina sveglia'
                            : 'Delete alarm'}
                      </span>
                    </button>
                  </div>
                `
              : nothing}
        </div>
      </dialog>
    `;
  }

  protected render() {
    if (!this._config) return nothing;
    const it = this._isIt;
    const alarms = this._resolveAllAlarms();
    const count = alarms.length;

    return html`
      <div
        class="alarm-carousel ${count === 1 ? 'is-single' : 'is-multi'}"
        @mousedown=${this._onTrackMouseDown}
        @mousemove=${this._onTrackMouseMove}
        @mouseup=${this._onTrackMouseUp}
        @mouseleave=${this._onTrackMouseUp}
      >
        ${count === 0
          ? html`${this._renderEmptySlide(it)}${this._renderAddSlide(it)}`
          : count === 1
            ? html`${this._renderAlarmTile(alarms[0], true)}${this._renderAddSlide(it)}`
            : html`
                ${alarms.map((a) => this._renderAlarmTile(a, false))}
                ${this._renderAddSlide(it)}
              `}
      </div>

      ${this._popupOpen ? this._renderPopup() : nothing}
    `;
  }

  static styles = [
    m3eBaseStyles,
    m3eDialogStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .alarm-carousel {
        display: flex;
        align-items: stretch;
        gap: 10px;
        width: 100%;
        overflow-x: auto;
        overflow-y: visible;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-x pan-y;
      }

      .alarm-carousel::-webkit-scrollbar {
        display: none;
      }

      .alarm-carousel.is-single {
        overflow: visible;
      }

      .carousel-slide {
        scroll-snap-align: start;
        flex-shrink: 0;
        display: flex;
      }

      .carousel-slide.is-full {
        flex: 1 1 auto;
        min-width: 0;
      }

      .carousel-slide.is-half {
        width: calc(50% - 5px);
        min-width: 220px;
      }

      .carousel-slide.is-add-slot {
        width: 58px;
        flex: 0 0 58px;
        align-items: center;
        justify-content: center;
      }

      .transparent-add-btn {
        appearance: none;
        border: 0;
        background: transparent;
        box-shadow: none;
        padding: 0;
        width: 100%;
        height: 100%;
        min-height: 120px;
        display: grid;
        place-items: center;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .transparent-add-btn:active .add-fab-circle {
        border-radius: 9999px;
        transform: scale(0.9);
      }

      @media (max-width: 520px) {
        .carousel-slide.is-half {
          width: calc(78% - 5px);
          min-width: 210px;
        }
      }

      ha-card.alarm-root {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 172px;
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

      ha-card.alarm-root.is-active {
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }

      ha-card.alarm-root.is-pressed {
        transform: scale(var(--m3e-press-scale-tile, 0.965));
      }

      ha-card.alarm-root.is-wide-card.is-pressed {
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
        ha-card.alarm-root:hover .state-layer {
          background-color: color-mix(in srgb, currentColor 8%, transparent);
        }
      }

      .header {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .title-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .leading-icon {
        --mdc-icon-size: 21px;
        flex-shrink: 0;
        color: var(--md-sys-color-primary);
      }

      ha-card.is-active .leading-icon {
        color: var(--md-sys-color-on-primary-container);
      }

      .title {
        font-size: 15px;
        font-weight: 600;
        line-height: 20px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .status-chip {
        flex-shrink: 0;
        padding: 3px 9px;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 600;
        background-color: var(--md-sys-color-surface-container-highest);
        color: var(--md-sys-color-on-surface-variant);
      }

      ha-card.is-active .status-chip {
        background-color: color-mix(in srgb, var(--md-sys-color-on-primary-container) 14%, transparent);
        color: var(--md-sys-color-on-primary-container);
      }

      .body {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin: 12px 0;
      }

      .clock-col {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }

      .alarm-time {
        font-size: 36px;
        font-weight: 600;
        line-height: 1.05;
        letter-spacing: -0.02em;
        font-variant-numeric: tabular-nums;
      }

      .alarm-recurrence {
        font-size: 12.5px;
        font-weight: 500;
        opacity: 0.82;
      }

      .footer {
        position: relative;
        z-index: 1;
        font-size: 12.5px;
        font-weight: 500;
        color: var(--md-sys-color-on-surface-variant);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      ha-card.is-active .footer {
        color: var(--md-sys-color-on-primary-container);
        opacity: 0.88;
      }

      /* M3 Switch */
      .m3-switch {
        appearance: none;
        border: 2px solid var(--md-sys-color-outline);
        background-color: var(--md-sys-color-surface-container-highest);
        width: 52px;
        height: 32px;
        border-radius: 9999px;
        padding: 2px;
        cursor: pointer;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        transition: background-color 200ms ease, border-color 200ms ease;
      }

      .m3-switch.checked {
        background-color: var(--md-sys-color-primary);
        border-color: var(--md-sys-color-primary);
      }

      ha-card.is-active .m3-switch.checked {
        background-color: var(--md-sys-color-on-primary-container);
        border-color: var(--md-sys-color-on-primary-container);
      }

      .m3-switch-thumb {
        width: 16px;
        height: 16px;
        border-radius: 9999px;
        background-color: var(--md-sys-color-outline);
        color: var(--md-sys-color-primary);
        display: grid;
        place-items: center;
        transform: translateX(2px);
        transition:
          transform var(--m3e-spring-spatial-fast),
          width 150ms ease,
          height 150ms ease;
      }

      .m3-switch.checked .m3-switch-thumb {
        width: 24px;
        height: 24px;
        background-color: var(--md-sys-color-on-primary);
        transform: translateX(20px);
      }

      ha-card.is-active .m3-switch.checked .m3-switch-thumb {
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }

      /* + Add Alarm Card */
      .add-alarm-card {
        justify-content: center;
        align-items: center;
      }

      .add-card-inner {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        text-align: center;
      }

      .add-fab-circle {
        width: 54px;
        height: 54px;
        border-radius: 18px;
        background: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
        display: grid;
        place-items: center;
        transition:
          border-radius var(--m3e-spring-spatial-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .add-alarm-card:active .add-fab-circle {
        border-radius: 9999px;
        transform: scale(0.92);
      }

      .add-fab-circle ha-icon {
        --mdc-icon-size: 26px;
      }

      .add-title {
        font-size: 15px;
        font-weight: 600;
      }

      .add-sub {
        font-size: 12px;
        color: var(--md-sys-color-on-surface-variant);
      }

      /* Popup Sheet */
      .alarm-sheet {
        display: flex;
        flex-direction: column;
        gap: 16px;
        max-width: 420px;
        width: 100%;
      }

      .sheet-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .sheet-title-col {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .sheet-title {
        font-size: 17px;
        font-weight: 600;
      }

      .sheet-subtitle {
        font-size: 12.5px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .icon-circle-btn {
        appearance: none;
        border: none;
        cursor: pointer;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        flex-shrink: 0;
      }

      .icon-circle-btn.tonal {
        background-color: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
      }

      .header-spacer {
        width: 42px;
      }

      .detail-hero {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 8px 0;
      }

      .detail-clock {
        font-size: 52px;
        font-weight: 600;
        line-height: 1.05;
        font-variant-numeric: tabular-nums;
      }

      .detail-sub {
        font-size: 14px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .detail-actions {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .m3-pill-btn,
      .m3-squircle-btn {
        appearance: none;
        border: none;
        cursor: pointer;
        width: 100%;
        height: 50px;
        padding: 0 18px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        font-family: inherit;
        font-size: 14px;
        font-weight: 600;
        transition:
          border-radius var(--m3e-spring-spatial-fast),
          transform var(--m3e-spring-spatial-fast);
      }

      .m3-pill-btn {
        border-radius: 9999px;
      }

      .m3-pill-btn.is-primary {
        background-color: var(--md-sys-color-primary);
        color: var(--md-sys-color-on-primary);
      }

      .m3-pill-btn.is-tonal {
        background-color: var(--md-sys-color-secondary-container);
        color: var(--md-sys-color-on-secondary-container);
      }

      .m3-squircle-btn {
        border-radius: 16px;
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
      }

      .m3-squircle-btn.is-danger {
        background-color: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }

      .hms-picker {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }

      .hms-column {
        display: flex;
        flex-direction: column;
        gap: 2px;
        width: 96px;
      }

      .hms-cap {
        appearance: none;
        border: 0;
        height: 36px;
        background: var(--md-sys-color-surface-container-highest);
        color: var(--md-sys-color-primary);
        display: grid;
        place-items: center;
        cursor: pointer;
      }

      .hms-cap.is-top {
        border-radius: 18px 18px 6px 6px;
      }

      .hms-cap.is-bottom {
        border-radius: 6px 6px 18px 18px;
      }

      .hms-readout {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 8px 4px 6px;
        border-radius: 6px;
        background: var(--md-sys-color-surface-container-high);
      }

      .hms-input {
        width: 100%;
        border: 0;
        outline: none;
        background: transparent;
        color: var(--md-sys-color-on-surface);
        font-family: inherit;
        font-size: 32px;
        font-weight: 600;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }

      .hms-unit {
        font-size: 11px;
        color: var(--md-sys-color-on-surface-variant);
      }

      .hms-sep {
        font-size: 28px;
        font-weight: 600;
        color: var(--md-sys-color-on-surface-variant);
      }

      .settings-card {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        border-radius: 24px;
        background-color: var(--md-sys-color-surface-container-high);
      }

      .field-row {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .field-label {
        font-size: 13px;
        font-weight: 600;
      }

      .m3-input {
        height: 44px;
        padding: 0 14px;
        border-radius: 14px;
        border: 1px solid var(--md-sys-color-outline-variant);
        background-color: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface);
        font-family: inherit;
        font-size: 14px;
      }

      .device-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .device-chip {
        appearance: none;
        border: 1px solid var(--md-sys-color-outline-variant);
        background: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface);
        height: 34px;
        padding: 0 12px;
        border-radius: 10px;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 500;
        cursor: pointer;
      }

      .device-chip.is-selected {
        border-color: var(--md-sys-color-primary);
        background: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
        border-radius: 9999px;
      }

      .weekday-row {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 6px;
        margin-top: 4px;
      }

      .day-circle {
        appearance: none;
        border: 1px solid var(--md-sys-color-outline-variant);
        background: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface-variant);
        aspect-ratio: 1;
        border-radius: 50%;
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        display: grid;
        place-items: center;
        cursor: pointer;
        transition:
          border-radius var(--m3e-spring-spatial-fast),
          background-color var(--m3e-spring-effects-fast);
      }

      .day-circle.is-selected {
        border-color: var(--md-sys-color-primary);
        background: var(--md-sys-color-primary);
        color: var(--md-sys-color-on-primary);
        border-radius: 12px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-alarm-card': M3EAlarmCard;
  }
}
