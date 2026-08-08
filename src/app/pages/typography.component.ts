import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';

const WEIGHTS = [
  { class: 'fw-light', value: 300, label: 'Light' },
  { class: 'fw-normal', value: 400, label: 'Normal' },
  { class: 'fw-medium', value: 500, label: 'Medium' },
  { class: 'fw-semibold', value: 600, label: 'Semibold' },
  { class: 'fw-bold', value: 700, label: 'Bold' },
  { class: 'fw-bolder', value: 800, label: 'Extra Bold' },
];

const SIZES = [
  { class: 'small', label: 'Tamanho XS (0.75rem)' },
  { class: 'fs-6', label: 'Tamanho SM (0.875rem)' },
  { class: 'fs-6', label: 'Tamanho Base (1rem)' },
  { class: 'fs-5', label: 'Tamanho LG (1.125rem)' },
  { class: 'fs-5', label: 'Tamanho XL (1.25rem)' },
  { class: 'fs-4', label: 'Tamanho 2XL (1.5rem)' },
];

const COLORS = [
  { class: 'text-brand', label: 'Primary' },
  { class: 'text-success', label: 'Success' },
  { class: 'text-warning', label: 'Warning' },
  { class: 'text-danger', label: 'Danger' },
  { class: 'text-info', label: 'Info' },
  { class: 'text-heading', label: 'Heading' },
  { class: 'text-body', label: 'Body' },
  { class: 'text-muted-tx', label: 'Muted' },
];

const SCALE = [
  { label: 'Display', size: '3rem', usage: 'Hero, titles', bold: true },
  { label: 'H1', size: '2.25rem', usage: 'Page title', bold: true },
  { label: 'H2', size: '1.875rem', usage: 'Section', bold: true },
  { label: 'H3', size: '1.5rem', usage: 'Card title', bold: true },
  { label: 'Body', size: '1rem', usage: 'Default text', bold: false },
  { label: 'Small', size: '0.875rem', usage: 'Labels', bold: false },
  { label: 'Caption', size: '0.75rem', usage: 'Meta, badges', bold: false },
  { label: 'Tiny', size: '0.625rem', usage: 'Footnotes', bold: false },
];

@Component({
  selector: 'app-typography',
  standalone: true,
  imports: [CardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`code.code-chip { background: var(--tx-border-subtle); border-radius: .25rem; padding: .125rem .375rem; font-size: .75rem; color: var(--tx-text-muted); }`],
  template: `
    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Tipografia</h1>
        <p class="mt-1 small text-muted-tx mb-0">Sistema editorial completo com escala, pesos e cores.</p>
      </div>

      <app-card title="Títulos" icon="type">
        <div class="d-flex flex-column gap-3">
          <div class="d-flex align-items-baseline justify-content-between border-bottom border-themed pb-3"><h1 class="fw-bold text-heading text-title-md mb-0">Heading 1</h1><code class="code-chip">h1.text-title-md</code></div>
          <div class="d-flex align-items-baseline justify-content-between border-bottom border-themed pb-3"><h2 class="fw-bold text-heading text-title-sm mb-0">Heading 2</h2><code class="code-chip">h2.text-title-sm</code></div>
          <div class="d-flex align-items-baseline justify-content-between border-bottom border-themed pb-3"><h3 class="fw-bold text-heading fs-2 mb-0">Heading 3</h3><code class="code-chip">h3.fs-2</code></div>
          <div class="d-flex align-items-baseline justify-content-between border-bottom border-themed pb-3"><h4 class="fw-bold text-heading fs-4 mb-0">Heading 4</h4><code class="code-chip">h4.fs-4</code></div>
          <div class="d-flex align-items-baseline justify-content-between border-bottom border-themed pb-3"><h5 class="fw-bold text-heading fs-5 mb-0">Heading 5</h5><code class="code-chip">h5.fs-5</code></div>
          <div class="d-flex align-items-baseline justify-content-between"><h6 class="fw-bold text-heading fs-6 mb-0">Heading 6</h6><code class="code-chip">h6.fs-6</code></div>
        </div>
      </app-card>

      <app-card title="Pesos de fonte" icon="type">
        <div class="d-flex flex-column gap-3">
          @for (w of weights; track w.class) {
            <div class="d-flex align-items-baseline justify-content-between">
              <p class="fs-5 text-heading mb-0" [class]="w.class">{{ w.label }} — {{ w.value }}</p>
              <code class="code-chip">{{ w.class }}</code>
            </div>
          }
        </div>
      </app-card>

      <div class="row g-4">
        <div class="col-12 col-xl-6">
          <app-card title="Tamanhos de texto" icon="type">
            <div class="d-flex flex-column gap-2">
              @for (s of sizes; track s.label) {
                <p class="text-heading mb-0" [class]="s.class">{{ s.label }} <code class="code-chip ms-2">{{ s.class }}</code></p>
              }
            </div>
          </app-card>
        </div>
        <div class="col-12 col-xl-6">
          <app-card title="Transformações" icon="type">
            <div class="d-flex flex-column gap-3 fs-6">
              <p class="text-capitalize text-body mb-0">capitalized text</p>
              <p class="text-lowercase text-body mb-0">LOWERCASE TEXT</p>
              <p class="text-uppercase text-body mb-0">uppercase text</p>
              <p class="fst-italic text-body mb-0">Texto em itálico</p>
              <p class="text-body mb-0"><del>Texto riscado</del></p>
              <p class="text-body mb-0"><u>Texto sublinhado</u></p>
              <p class="text-body mb-0">Texto com <mark class="bg-warning-subtle px-1">destaque</mark></p>
            </div>
          </app-card>
        </div>
      </div>

      <app-card title="Cores de texto" icon="palette">
        <div class="row g-3">
          @for (c of colors; track c.class) {
            <div class="col-6 col-sm-4 col-lg-3">
              <div class="rounded-3 border border-themed p-3">
                <p class="fs-6 fw-semibold mb-0" [class]="c.class">{{ c.label }}</p>
                <code class="text-muted-tx" style="font-size:10px">{{ c.class }}</code>
              </div>
            </div>
          }
        </div>
      </app-card>

      <app-card title="Escala do design system" icon="type">
        <div class="row g-4">
          @for (s of scale; track s.label) {
            <div class="col-6 col-sm-4 col-lg-3">
              <div class="d-flex flex-column align-items-center rounded-3 border border-themed p-4">
                <p class="text-heading mb-0" [style.font-size]="s.size" [style.font-weight]="s.bold ? 700 : 400" style="line-height: 1.2">Aa</p>
                <p class="mt-3 small fw-semibold text-heading mb-0">{{ s.label }}</p>
                <p class="small text-muted-tx mb-0">{{ s.size }} · {{ s.usage }}</p>
              </div>
            </div>
          }
        </div>
      </app-card>
    </div>
  `,
})
export class TypographyPageComponent implements OnInit {
  private ui = inject(UiService);
  protected weights = WEIGHTS;
  protected sizes = SIZES;
  protected colors = COLORS;
  protected scale = SCALE;
  ngOnInit() {
    this.ui.setPageTitle('Tipografia');
  }
}
