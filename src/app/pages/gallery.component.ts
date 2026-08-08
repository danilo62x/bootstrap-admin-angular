import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

type MediaType = 'image' | 'video';
type Tab = 'all' | 'image' | 'video';

interface Media {
  id: string;
  title: string;
  type: MediaType;
  meta: string;
  /** Imagem (ou poster do vídeo) — Lorem Picsum, livre de direitos autorais */
  thumb: string;
  /** URL do vídeo (Blender open movies / amostras públicas — Creative Commons) */
  video?: string;
  span: boolean;
}

// Mídia 100% livre de direitos autorais:
//  • Imagens: Lorem Picsum (picsum.photos) — domínio público, sem atribuição.
//  • Vídeos: Big Buck Bunny (Blender CC-BY) e flower (MDN CC0) via hosts públicos estáveis.
const pic = (seed: string, w = 800, h = 600) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const VID_BBB720 = 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4';
const VID_BBB360 = 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4';
const VID_FLOWER = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const VID_BBB_W3 = 'https://www.w3schools.com/html/mov_bbb.mp4';

const MEDIA: Media[] = [
  { id: '1', title: 'Pôr do sol na praia', type: 'image', meta: '1920 × 1080', thumb: pic('praia', 800, 1100), span: true },
  { id: '2', title: 'Montanhas ao amanhecer', type: 'image', meta: '2400 × 1600', thumb: pic('montanha'), span: false },
  { id: '3', title: 'Tour pelo escritório', type: 'video', meta: '00:10 · MP4', thumb: pic('escritorio'), video: VID_BBB720, span: false },
  { id: '4', title: 'Arquitetura moderna', type: 'image', meta: '1600 × 2000', thumb: pic('arquitetura', 800, 1100), span: true },
  { id: '5', title: 'Lançamento do produto', type: 'video', meta: '00:06 · MP4', thumb: pic('produto'), video: VID_FLOWER, span: false },
  { id: '6', title: 'Floresta tropical', type: 'image', meta: '2048 × 1365', thumb: pic('floresta'), span: false },
  { id: '7', title: 'Cidade à noite', type: 'image', meta: '1920 × 1280', thumb: pic('cidade'), span: false },
  { id: '8', title: 'Depoimento de cliente', type: 'video', meta: '00:10 · MP4', thumb: pic('depoimento', 800, 1100), video: VID_BBB_W3, span: true },
  { id: '9', title: 'Detalhe de textura', type: 'image', meta: '1500 × 1500', thumb: pic('textura'), span: false },
  { id: '10', title: 'Equipe em reunião', type: 'image', meta: '2200 × 1400', thumb: pic('equipe'), span: false },
  { id: '11', title: 'Bastidores do evento', type: 'video', meta: '00:10 · MP4', thumb: pic('evento'), video: VID_BBB360, span: false },
  { id: '12', title: 'Paisagem minimalista', type: 'image', meta: '1920 × 1080', thumb: pic('paisagem', 800, 1100), span: true },
];

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'image', label: 'Imagens' },
  { id: 'video', label: 'Vídeos' },
];

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .gal-tab { background: transparent; border: 0; transition: all .15s; }
      .gal-tab:not(.active):hover { background: var(--tx-border-subtle); }
      .gal-grid { display: grid; grid-auto-rows: 180px; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
      @media (min-width: 576px) { .gal-grid { grid-template-columns: repeat(3, 1fr); } }
      @media (min-width: 992px) { .gal-grid { grid-template-columns: repeat(4, 1fr); } }
      .gal-item { background: transparent; border: 0; }
      .gal-item.span2 { grid-row: span 2; }
      .gal-thumb { background-color: #1d2939; background-size: cover; background-position: center; transition: transform .3s; }
      .gal-item:hover .gal-thumb { transform: scale(1.05); }
      .gal-overlay { background: linear-gradient(to top, rgba(16,24,40,.7), transparent); opacity: 0; transition: opacity .2s; }
      .gal-item:hover .gal-overlay { opacity: 1; }
      .gal-corner { opacity: 0; transition: opacity .2s; background: rgba(255,255,255,.9); }
      .gal-item:hover .gal-corner { opacity: 1; }
      .gal-badge { background: rgba(16,24,40,.6); backdrop-filter: blur(4px); }
      .lb-backdrop { background: rgba(16,24,40,.8); backdrop-filter: blur(4px); z-index: 80; }
      .lb-btn { background: rgba(255,255,255,.1); border: 0; }
      .lb-btn:hover { background: rgba(255,255,255,.2); }
      .rot-180 { transform: rotate(180deg); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div class="d-flex flex-column gap-3 flex-sm-row align-items-sm-end justify-content-sm-between">
        <div>
          <h1 class="text-title-sm fw-bold text-heading">Galeria</h1>
          <p class="mt-1 small text-muted-tx mb-0">Imagens e vídeos da sua biblioteca de mídia.</p>
        </div>
        <div class="d-inline-flex rounded-3 border border-themed p-1">
          @for (t of tabs; track t.id) {
            <button (click)="selectTab(t.id)" class="gal-tab rounded-2 px-4 py-1 small fw-medium" [class]="tab() === t.id ? 'active bg-brand text-white' : 'text-muted-tx'">
              {{ t.label }}
            </button>
          }
        </div>
      </div>

      <div class="gal-grid">
        @for (m of filtered(); track m.id; let idx = $index) {
          <button (click)="lightboxIndex.set(idx)" class="gal-item position-relative overflow-hidden rounded-4 border border-themed text-start shadow-theme-sm" [class.span2]="m.span">
            <div class="gal-thumb w-100 h-100" [style.background-image]="'url(' + m.thumb + ')'"></div>
            @if (m.type === 'video') {
              <span class="gal-badge position-absolute d-inline-flex align-items-center gap-1 rounded-pill px-2 py-1 small fw-medium text-white" style="left:.75rem;top:.75rem">
                <app-icon name="eye" [size]="12" /> Vídeo
              </span>
            }
            <div class="gal-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-end p-3">
              <p class="small fw-semibold text-white mb-0">{{ m.title }}</p>
              <p class="small text-white-50 mb-0">{{ m.meta }}</p>
            </div>
            <span class="gal-corner position-absolute d-flex align-items-center justify-content-center rounded-3 text-dark" style="right:.75rem;top:.75rem;height:2rem;width:2rem">
              <app-icon name="grid" [size]="16" />
            </span>
          </button>
        }
      </div>

      @if (filtered().length === 0) {
        <div class="surface-card rounded-4 border border-themed p-5 text-center small text-muted-tx shadow-theme-sm">
          Nenhuma mídia nesta categoria.
        </div>
      }

      <!-- Lightbox -->
      @if (active(); as act) {
        <div class="lb-backdrop position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4" (click)="onBackdrop($event)">
          <button (click)="close()" class="lb-btn position-absolute d-flex align-items-center justify-content-center rounded-circle text-white" style="right:1rem;top:1rem;height:2.5rem;width:2.5rem" aria-label="Fechar">
            <app-icon name="x" [size]="22" />
          </button>

          <button (click)="prev()" class="lb-btn position-absolute d-flex align-items-center justify-content-center rounded-circle text-white" style="left:1rem;height:2.75rem;width:2.75rem" aria-label="Anterior">
            <app-icon name="chevron-right" [size]="24" class="rot-180" />
          </button>

          <div class="w-100" style="max-width:48rem">
            <div class="d-flex align-items-center justify-content-center overflow-hidden rounded-4 shadow-theme-lg" style="aspect-ratio:16/9;background:#0c111d">
              @if (act.type === 'video') {
                <video [src]="act.video" [poster]="act.thumb" controls autoplay playsinline class="w-100 h-100 object-fit-contain"></video>
              } @else {
                <img [src]="act.thumb" [alt]="act.title" class="w-100 h-100 object-fit-contain" />
              }
            </div>
            <div class="mt-3 d-flex align-items-center justify-content-between">
              <div>
                <p class="fs-6 fw-semibold text-white mb-0">{{ act.title }}</p>
                <p class="small text-white-50 mb-0">{{ act.type === 'video' ? 'Vídeo' : 'Imagem' }} · {{ act.meta }}</p>
              </div>
              <span class="small text-white-50">{{ (lightboxIndex() ?? 0) + 1 }} / {{ filtered().length }}</span>
            </div>
          </div>

          <button (click)="next()" class="lb-btn position-absolute d-flex align-items-center justify-content-center rounded-circle text-white" style="right:1rem;bottom:1rem;height:2.75rem;width:2.75rem" aria-label="Próximo">
            <app-icon name="chevron-right" [size]="24" />
          </button>
        </div>
      }
    </div>
  `,
})
export class GalleryPageComponent {
  private ui = inject(UiService);

  protected tabs = TABS;
  protected tab = signal<Tab>('all');
  protected lightboxIndex = signal<number | null>(null);

  protected filtered = computed(() => MEDIA.filter((m) => this.tab() === 'all' || m.type === this.tab()));

  protected active = computed(() => {
    const i = this.lightboxIndex();
    return i !== null ? (this.filtered()[i] ?? null) : null;
  });

  constructor() {
    this.ui.setPageTitle('Galeria');
  }

  selectTab(t: Tab) {
    this.tab.set(t);
    this.lightboxIndex.set(null);
  }

  close() {
    this.lightboxIndex.set(null);
  }

  prev() {
    this.lightboxIndex.update((i) => (i === null ? null : (i - 1 + this.filtered().length) % this.filtered().length));
  }

  next() {
    this.lightboxIndex.update((i) => (i === null ? null : (i + 1) % this.filtered().length));
  }

  onBackdrop(e: MouseEvent) {
    if (e.target === e.currentTarget) this.close();
  }
}
