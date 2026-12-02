import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * Generates a closed 12-segment cubic Bézier SVG path around (24, 24)
 * from a polar radius function r(theta). Because all 7 M3 Expressive shapes
 * share the exact same 12-segment `M ... C ... Z` topology, SVG SMIL
 * `<animate attributeName="d">` morphs smoothly between them in every browser
 * (Chrome, Android WebView, Safari/iOS Companion App, Firefox) with zero JS
 * animation frames.
 */
function buildPolarBezierPath(radiusAt: (theta: number) => number, segments = 12): string {
  const cx = 24;
  const cy = 24;
  const pts: Array<{ x: number; y: number; tx: number; ty: number }> = [];
  const step = (Math.PI * 2) / segments;
  const eps = 0.001;

  for (let i = 0; i < segments; i++) {
    const t = i * step - Math.PI / 2;
    const r = radiusAt(t);
    const dr = (radiusAt(t + eps) - radiusAt(t - eps)) / (2 * eps);
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    const x = cx + r * cos;
    const y = cy + r * sin;
    // Derivative dP/dtheta = (dr*cos - r*sin, dr*sin + r*cos)
    const tx = dr * cos - r * sin;
    const ty = dr * sin + r * cos;
    pts.push({ x, y, tx, ty });
  }

  const handleScale = (4 / 3) * Math.tan(step / 4);
  const f = (n: number) => n.toFixed(2);
  let d = `M ${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < segments; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % segments];
    const c1x = p0.x + p0.tx * handleScale;
    const c1y = p0.y + p0.ty * handleScale;
    const c2x = p1.x - p1.tx * handleScale;
    const c2y = p1.y - p1.ty * handleScale;
    d += ` C ${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p1.x)} ${f(p1.y)}`;
  }
  return `${d} Z`;
}

// 7 official M3 Expressive loading-indicator shape archetypes (all 12-segment Bézier loops)
const SHAPE_SOFT_BURST = buildPolarBezierPath((t) => 15.2 + 2.4 * Math.cos(6 * t));
const SHAPE_COOKIE_4 = buildPolarBezierPath((t) => 15.0 + 2.8 * Math.cos(4 * t));
const SHAPE_OVAL = buildPolarBezierPath((t) => 15.5 + 3.0 * Math.cos(2 * t));
const SHAPE_PENTAGON = buildPolarBezierPath((t) => 15.4 + 2.0 * Math.cos(5 * t));
const SHAPE_CLOVER = buildPolarBezierPath((t) => 14.8 + 3.1 * Math.cos(3 * t));
const SHAPE_PILL = buildPolarBezierPath((t) => 15.0 + 3.6 * Math.cos(2 * (t + Math.PI / 4)));
const SHAPE_SUNNY = buildPolarBezierPath((t) => 15.6 + 2.1 * Math.cos(6 * (t + Math.PI / 6)));

const MORPH_VALUES = [
  SHAPE_SOFT_BURST,
  SHAPE_COOKIE_4,
  SHAPE_OVAL,
  SHAPE_PENTAGON,
  SHAPE_CLOVER,
  SHAPE_PILL,
  SHAPE_SUNNY,
  SHAPE_SOFT_BURST,
].join(';');

/**
 * Native Material 3 Expressive Loading Indicator (`<m3e-loading-indicator>`).
 *
 * Implements the official M3 Expressive 7-shape morphing indicator for short
 * indeterminate waits (200ms–5s):
 * - `variant="default"` (uncontained): inherits `currentColor` (ideal inside buttons & tiles)
 * - `variant="contained"`: circular `primary-container` backdrop + `on-primary-container` glyph
 */
@customElement('m3e-loading-indicator')
export class M3ELoadingIndicator extends LitElement {
  @property({ type: Number }) public size = 24;
  @property({ type: String }) public variant: 'default' | 'contained' = 'default';
  @property({ type: String }) public label = 'Loading';

  protected render() {
    const px = Math.max(16, Math.min(240, Number(this.size) || 24));
    const isContained = this.variant === 'contained';
    return html`
      <span
        class="loader-root ${isContained ? 'is-contained' : 'is-default'}"
        style="--m3e-loader-size: ${px}px;"
        role="progressbar"
        aria-label=${this.label}
        aria-busy="true"
      >
        <svg class="loader-svg" viewBox="0 0 48 48" aria-hidden="true">
          <path class="loader-shape" d=${SHAPE_SOFT_BURST} fill="currentColor">
            <animate
              attributeName="d"
              dur="4.2s"
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.2 0 0 1;0.2 0 0 1;0.2 0 0 1;0.2 0 0 1;0.2 0 0 1;0.2 0 0 1;0.2 0 0 1"
              values=${MORPH_VALUES}
            />
          </path>
        </svg>
      </span>
    `;
  }

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      line-height: 0;
      flex-shrink: 0;
    }

    .loader-root {
      width: var(--m3e-loader-size, 24px);
      height: var(--m3e-loader-size, 24px);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      color: inherit;
    }

    .loader-root.is-contained {
      background: var(--m3e-loader-container, var(--md-sys-color-primary-container, #2e4379));
      color: var(--m3e-loader-color, var(--md-sys-color-on-primary-container, #dae2ff));
      padding: calc(var(--m3e-loader-size, 48px) * 0.1);
      box-sizing: border-box;
    }

    .loader-svg {
      width: 100%;
      height: 100%;
      display: block;
      animation: m3e-loader-spin 3.2s linear infinite;
      transform-origin: center center;
    }

    @keyframes m3e-loader-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .loader-svg {
        animation: none;
      }
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-loading-indicator': M3ELoadingIndicator;
  }
}
