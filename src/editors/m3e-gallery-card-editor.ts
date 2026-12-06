import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, M3EGalleryCardConfig } from '../types/home-assistant';
import { getLocale } from '../utils/i18n';

@customElement('m3e-gallery-card-editor')
export class M3EGalleryCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: M3EGalleryCardConfig;

  public setConfig(config: M3EGalleryCardConfig): void {
    this._config = { ...config };
  }

  private get _isIt(): boolean {
    return getLocale(this.hass) === 'it';
  }

  private _emit(next: M3EGalleryCardConfig): void {
    const cleaned = { ...next };
    for (const k of [
      'title',
      'folder_sensor',
      'folder',
      'default_folder',
      'target_entity',
      'action_label',
      'current_artwork_entity',
    ] as const) {
      if (cleaned[k] === '') delete cleaned[k];
    }
    this._config = cleaned;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: cleaned },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _onChanged = (ev: CustomEvent<{ value: Record<string, unknown> }>): void => {
    if (!this._config) return;
    this._emit({
      ...this._config,
      ...(ev.detail.value as Partial<M3EGalleryCardConfig>),
    });
  };

  private _computeLabel = (schema: { name: string }): string => {
    const labels: Record<string, string> = this._isIt
      ? {
          title: 'Titolo (opzionale)',
          folder_sensor: 'Sensore cartella / immagini',
          folder: 'Percorso base cartella (opzionale)',
          group_by_subfolder: 'Raggruppa per sottocartella',
          default_folder: 'Sottocartella predefinita',
          carousel_layout: 'Layout M3 Carousel',
          transparent: 'Sfondo trasparente',
          height: 'Altezza carosello (px)',
          show_filename: 'Mostra titolo immagine',
          server_thumbnails: 'Miniature lato server (SamsungTV Smart)',
          action_mode: 'Azione pulsante pop-up',
          target_entity: 'Dispositivo di destinazione (Chromecast / TV)',
          action_label: 'Etichetta pulsante personalizzata',
          tap_action: 'Azione al tap sull’immagine',
          show_current_artwork: 'Mostra opera attuale (Frame Art) come prima immagine',
          current_artwork_entity: 'Sensore / Immagine Frame Art (opzionale, auto da TV)',
        }
      : {
          title: 'Title (optional)',
          folder_sensor: 'Folder / images sensor',
          folder: 'Base folder path (optional)',
          group_by_subfolder: 'Group by subfolder',
          default_folder: 'Default subfolder',
          carousel_layout: 'M3 Carousel layout',
          transparent: 'Transparent background',
          height: 'Carousel height (px)',
          show_filename: 'Show image title',
          server_thumbnails: 'Server-side thumbnails (SamsungTV Smart)',
          action_mode: 'Popup button action',
          target_entity: 'Target device (Chromecast / TV)',
          action_label: 'Custom button label',
          tap_action: 'Tap action on image',
          show_current_artwork: 'Show current Frame Art artwork first in carousel',
          current_artwork_entity: 'Frame Art sensor / image entity (optional, auto from TV)',
        };
    return labels[schema.name] ?? schema.name;
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const isIt = this._isIt;

    const data = {
      title: this._config.title ?? '',
      folder_sensor: this._config.folder_sensor ?? this._config.sensor ?? '',
      folder: this._config.folder ?? '',
      group_by_subfolder: Boolean(this._config.group_by_subfolder),
      default_folder: this._config.default_folder ?? '',
      carousel_layout: this._config.carousel_layout ?? 'multi_browse',
      transparent: Boolean(this._config.transparent),
      height: this._config.height ?? 220,
      show_filename: Boolean(this._config.show_filename),
      server_thumbnails: Boolean(this._config.server_thumbnails),
      action_mode: this._config.action_mode ?? 'cast',
      target_entity: this._config.target_entity ?? this._config.frame_tv_entity ?? '',
      action_label: this._config.action_label ?? '',
      tap_action: this._config.tap_action ?? 'popup',
      show_current_artwork: Boolean(this._config.show_current_artwork),
      current_artwork_entity: this._config.current_artwork_entity ?? '',
    };

    const sourceSchema = [
      { name: 'title', selector: { text: {} } },
      { name: 'folder_sensor', selector: { entity: { domain: 'sensor' } } },
      { name: 'folder', selector: { text: {} } },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'group_by_subfolder', selector: { boolean: {} } },
          { name: 'server_thumbnails', selector: { boolean: {} } },
        ],
      },
      ...(data.group_by_subfolder ? [{ name: 'default_folder', selector: { text: {} } }] : []),
    ];

    const actionSchema = [
      {
        name: 'action_mode',
        selector: {
          select: {
            mode: 'dropdown',
            options: isIt
              ? [
                  { value: 'cast', label: 'Cast su Chromecast / Media Player (Predefinito)' },
                  { value: 'frame_select', label: 'Samsung The Frame — Mostra opera' },
                  { value: 'frame_upload', label: 'Samsung The Frame — Carica opera' },
                  { value: 'custom', label: 'Azione personalizzata (YAML action:)' },
                  { value: 'none', label: 'Solo anteprima (nessun pulsante)' },
                ]
              : [
                  { value: 'cast', label: 'Cast to Chromecast / Media Player (Default)' },
                  { value: 'frame_select', label: 'Samsung The Frame — Display artwork' },
                  { value: 'frame_upload', label: 'Samsung The Frame — Upload artwork' },
                  { value: 'custom', label: 'Custom service (YAML action:)' },
                  { value: 'none', label: 'Preview only (no button)' },
                ],
          },
        },
      },
      ...(data.action_mode !== 'none'
        ? [
            { name: 'target_entity', selector: { entity: { domain: 'media_player' } } },
            { name: 'action_label', selector: { text: {} } },
            { name: 'show_current_artwork', selector: { boolean: {} } },
            ...(data.show_current_artwork
              ? [
                  {
                    name: 'current_artwork_entity',
                    selector: { entity: { domain: ['sensor', 'image', 'media_player'] } },
                  },
                ]
              : []),
          ]
        : []),
      {
        name: 'tap_action',
        selector: {
          select: {
            mode: 'dropdown',
            options: isIt
              ? [
                  { value: 'popup', label: 'Apri anteprima fullscreen + pulsante M3' },
                  { value: 'action', label: 'Esegui azione direttamente' },
                  { value: 'none', label: 'Nessuna azione' },
                ]
              : [
                  { value: 'popup', label: 'Open fullscreen preview + M3 button' },
                  { value: 'action', label: 'Run action immediately' },
                  { value: 'none', label: 'None' },
                ],
          },
        },
      },
    ];

    const layoutSchema = [
      {
        name: 'carousel_layout',
        selector: {
          select: {
            mode: 'dropdown',
            options: isIt
              ? [
                  { value: 'multi_browse', label: 'Multi-browse (M3 Predefinito)' },
                  { value: 'hero', label: 'Hero (Immagine grande + anteprima)' },
                  { value: 'center_hero', label: 'Hero centrato' },
                  { value: 'uncontained', label: 'Uncontained (scorrimento uniforme)' },
                ]
              : [
                  { value: 'multi_browse', label: 'Multi-browse (M3 Default)' },
                  { value: 'hero', label: 'Hero (Large focus + peek)' },
                  { value: 'center_hero', label: 'Center-aligned hero' },
                  { value: 'uncontained', label: 'Uncontained (uniform items)' },
                ],
          },
        },
      },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'height', selector: { number: { min: 140, max: 420, step: 10, mode: 'box' } } },
          { name: 'show_filename', selector: { boolean: {} } },
        ],
      },
      { name: 'transparent', selector: { boolean: {} } },
    ];

    return html`
      <div class="editor-root">
        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:image-multiple-outline"></ha-icon>
          <span slot="header">${isIt ? 'Sorgente immagini' : 'Content & Source'}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${sourceSchema}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined expanded>
          <ha-icon slot="leading-icon" icon="mdi:cast"></ha-icon>
          <span slot="header">${isIt ? 'Cast e Azioni' : 'Cast & Actions'}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${actionSchema}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>

        <ha-expansion-panel outlined>
          <ha-icon slot="leading-icon" icon="mdi:view-carousel-outline"></ha-icon>
          <span slot="header">${isIt ? 'Layout Carousel' : 'Carousel Layout'}</span>
          <div class="panel-body">
            <ha-form
              .hass=${this.hass}
              .data=${data}
              .schema=${layoutSchema}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._onChanged}
            ></ha-form>
          </div>
        </ha-expansion-panel>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }

    .editor-root {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    ha-expansion-panel {
      display: block;
      --expansion-panel-summary-padding: 0 16px;
      --expansion-panel-content-padding: 0;
    }

    .panel-body {
      padding: 12px 16px 16px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'm3e-gallery-card-editor': M3EGalleryCardEditor;
  }
}
