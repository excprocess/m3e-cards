import type { HassEntity, HomeAssistant } from '../types/home-assistant';
import { formatLastChanged } from './time';
import { getLocale } from './i18n';

const ISO_TS_RE = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/;

/**
 * Formats an ISO timestamp string into a compact relative label:
 * - EN: "In 38m", "In 2h 15m", "In 1d 4h", "12m ago", "Now"
 * - IT: "Tra 38m", "Tra 2h 15m", "Tra 1g 4h", "12m fa", "Ora"
 */
export function formatRelativeTimestamp(
  raw: string,
  hass?: HomeAssistant,
): string | null {
  const trimmed = raw.trim();
  if (!ISO_TS_RE.test(trimmed)) return null;
  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) return null;

  const isIt = getLocale(hass) === 'it';
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const absMin = Math.round(Math.abs(diffSec) / 60);

  if (diffSec >= 0) {
    if (absMin < 1) return isIt ? 'Tra <1m' : 'In <1m';
    if (absMin < 60) return isIt ? `Tra ${absMin}m` : `In ${absMin}m`;
    const h = Math.floor(absMin / 60);
    const m = absMin % 60;
    if (h < 24) {
      const hm = m > 0 ? `${h}h ${m}m` : `${h}h`;
      return isIt ? `Tra ${hm}` : `In ${hm}`;
    }
    const d = Math.floor(h / 24);
    const remH = h % 24;
    const dUnit = isIt ? 'g' : 'd';
    const dh = remH > 0 ? `${d}${dUnit} ${remH}h` : `${d}${dUnit}`;
    return isIt ? `Tra ${dh}` : `In ${dh}`;
  }

  if (absMin < 1) return isIt ? 'Ora' : 'Now';
  if (absMin < 60) return isIt ? `${absMin}m fa` : `${absMin}m ago`;
  const h = Math.floor(absMin / 60);
  const m = absMin % 60;
  if (h < 24) {
    const hm = m > 0 ? `${h}h ${m}m` : `${h}h`;
    return isIt ? `${hm} fa` : `${hm} ago`;
  }
  const d = Math.floor(h / 24);
  return isIt ? `${d}g fa` : `${d}d ago`;
}

const UPTIME_HINT_RE =
  /\b(uptime|tempo\s+di\s+attivit[aà]|last[\s_-]?boot|boot[\s_-]?time|avvio|attivo\s+da|online\s+since)\b/i;

/**
 * Returns true if the entity represents a past-timestamp uptime / boot-time sensor.
 */
export function isUptimeEntity(entity?: HassEntity): boolean {
  if (!entity) return false;
  const raw = String(entity.state ?? '').trim();
  if (!ISO_TS_RE.test(raw)) return false;
  const ts = Date.parse(raw);
  if (Number.isNaN(ts) || ts > Date.now() + 60_000) return false;

  const dc = String(entity.attributes.device_class ?? '').toLowerCase();
  if (dc === 'uptime') return true;
  if (dc !== 'timestamp' && dc !== '' && dc !== 'duration') return false;

  const lowId = entity.entity_id.toLowerCase();
  const friendly = String(entity.attributes.friendly_name ?? '');
  return lowId.includes('uptime') || UPTIME_HINT_RE.test(lowId) || UPTIME_HINT_RE.test(friendly);
}

/**
 * Formats an ISO past timestamp into a compact elapsed duration without "ago"/"fa"
 * (e.g. "7g 15h" / "7d 15h", "3h 24m", "42m", "18s").
 */
export function formatElapsedDuration(
  raw: string,
  hass?: HomeAssistant,
): string | null {
  const trimmed = raw.trim();
  if (!ISO_TS_RE.test(trimmed)) return null;
  const ts = Date.parse(trimmed);
  if (Number.isNaN(ts)) return null;

  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec === 0) return '<1m';
  if (diffSec < 60) return `${diffSec}s`;

  const totalMin = Math.floor(diffSec / 60);
  if (totalMin < 60) return `${totalMin}m`;

  const totalHours = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  if (totalHours < 24) {
    return mins > 0 ? `${totalHours}h ${mins}m` : `${totalHours}h`;
  }

  const isIt = getLocale(hass) === 'it';
  const dUnit = isIt ? 'g' : 'd';
  const days = Math.floor(totalHours / 24);
  const remHours = totalHours % 24;
  return remHours > 0 ? `${days}${dUnit} ${remHours}h` : `${days}${dUnit}`;
}

/**
 * Formats an ISO timestamp into a concise start date/time label for sensor subtitles
 * (e.g. "Attivo dal 28 nov, 22:10" / "Up since Nov 28, 10:10 PM").
 */
export function formatTimestampStartLabel(
  raw: string,
  hass?: HomeAssistant,
  isUptime = false,
): string | null {
  const trimmed = raw.trim();
  if (!ISO_TS_RE.test(trimmed)) return null;
  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) return null;

  const isIt = getLocale(hass) === 'it';
  const now = new Date();
  const sameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);

  const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const isToday = sameDay(date, now);
  const isYesterday = sameDay(date, yesterday);

  let dateStr: string;
  if (isToday) {
    dateStr = isIt ? 'oggi' : 'today';
  } else if (isYesterday) {
    dateStr = isIt ? 'ieri' : 'yesterday';
  } else {
    dateStr = date.toLocaleDateString([], { day: 'numeric', month: 'short' });
  }

  if (isUptime) {
    if (isToday || isYesterday) {
      return isIt ? `Attivo da ${dateStr}, ${timeStr}` : `Up since ${dateStr}, ${timeStr}`;
    }
    return isIt ? `Attivo dal ${dateStr}, ${timeStr}` : `Up since ${dateStr}, ${timeStr}`;
  }

  const capDate = isToday || isYesterday
    ? dateStr.charAt(0).toUpperCase() + dateStr.slice(1)
    : dateStr;
  return `${capDate}, ${timeStr}`;
}

export type EntityNamePart =
  | { type: 'entity' | 'device' | 'area' | 'floor' }
  | { type: 'text'; text: string };

export type EntityNameConfig = string | EntityNamePart | EntityNamePart[];
export type StateContentConfig = string | string[];

/**
 * Resolves a card's configured `name` (plain string, composed EntityNameItem/array,
 * or undefined) using Home Assistant's native `hass.formatEntityName()` API when available,
 * with a clean fallback for mock/preview environments.
 */
export function resolveEntityName(
  hass: HomeAssistant | undefined,
  entity: HassEntity | undefined,
  nameConfig: EntityNameConfig | undefined,
  fallbackId?: string,
): string {
  if (typeof nameConfig === 'string') {
    const trimmed = nameConfig.trim();
    if (trimmed) return trimmed;
  }

  if (entity && nameConfig !== undefined && nameConfig !== null && typeof nameConfig !== 'string') {
    if (typeof hass?.formatEntityName === 'function') {
      try {
        const formatted = hass.formatEntityName(entity, nameConfig);
        if (formatted && formatted.trim()) return formatted.trim();
      } catch {
        // Fall through to manual resolution
      }
    }

    const parts = Array.isArray(nameConfig) ? nameConfig : [nameConfig];
    const resolved: string[] = [];
    const regEntry = hass?.entities?.[entity.entity_id];
    const device = regEntry?.device_id ? hass?.devices?.[regEntry.device_id] : undefined;

    for (const part of parts) {
      if (!part || typeof part !== 'object') continue;
      if (part.type === 'text' && 'text' in part && part.text) {
        resolved.push(part.text);
      } else if (part.type === 'device') {
        const dn = device?.name_by_user || device?.name;
        if (dn) resolved.push(dn);
      } else if (part.type === 'entity') {
        const fn = entity.attributes.friendly_name;
        if (fn) resolved.push(fn);
      } else if (part.type === 'area') {
        const areaId = regEntry?.area_id || device?.area_id;
        const areaName = areaId ? hass?.areas?.[areaId]?.name : undefined;
        if (areaName) resolved.push(areaName);
      } else if (part.type === 'floor') {
        const areaId = regEntry?.area_id || device?.area_id;
        const floorId = areaId ? hass?.areas?.[areaId]?.floor_id : undefined;
        const floorName = floorId ? hass?.floors?.[floorId]?.name : undefined;
        if (floorName) resolved.push(floorName);
      }
    }
    if (resolved.length > 0) return resolved.join(' ');
  }

  if (entity?.attributes.friendly_name) {
    return entity.attributes.friendly_name;
  }
  return fallbackId || entity?.entity_id || '';
}

/**
 * Resolves Home Assistant's native `state_content` (`string | string[]`, e.g.
 * `['media_album_name', 'state']` or `'last_changed'`) into a clean display string.
 * Returns `null` if `state_content` is empty/unset or yields no values.
 */
export function resolveStateContent(
  hass: HomeAssistant | undefined,
  entity: HassEntity | undefined,
  stateContent: StateContentConfig | undefined,
  defaultStateFallback?: string,
): string | null {
  if (!entity || !stateContent) return null;
  const items = (Array.isArray(stateContent) ? stateContent : [stateContent])
    .map((s) => String(s ?? '').trim())
    .filter(Boolean);

  if (items.length === 0) return null;

  const parts: string[] = [];
  for (const key of items) {
    if (key === 'state') {
      const uptimeVal = isUptimeEntity(entity)
        ? formatElapsedDuration(String(entity.state ?? ''), hass)
        : null;
      const relTs = formatRelativeTimestamp(String(entity.state ?? ''), hass);
      const val =
        uptimeVal ??
        relTs ??
        (typeof hass?.formatEntityState === 'function'
          ? hass.formatEntityState(entity)
          : defaultStateFallback ?? entity.state);
      if (val && String(val).trim()) parts.push(String(val).trim());
    } else if (key === 'last_changed' || key === 'last-changed') {
      const rel = formatLastChanged(entity.last_changed);
      if (rel) parts.push(rel);
    } else if (key === 'last_updated' || key === 'last-updated') {
      const rel = formatLastChanged(entity.last_updated);
      if (rel) parts.push(rel);
    } else {
      const rawAttr = entity.attributes[key];
      if (rawAttr === undefined || rawAttr === null || rawAttr === '') continue;
      let formatted: string | undefined;
      if (typeof hass?.formatEntityAttributeValue === 'function') {
        try {
          formatted = hass.formatEntityAttributeValue(entity, key);
        } catch {
          formatted = undefined;
        }
      }
      const text = (formatted ?? String(rawAttr)).trim();
      if (text) parts.push(text);
    }
  }

  return parts.length > 0 ? parts.join(' · ') : null;
}
