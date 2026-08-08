import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Stat {
  label: string;
  value: string;
  accent: 'brand' | 'success' | 'warning';
}

const STATS: Stat[] = [
  { label: 'Receita', value: 'R$ 84.2k', accent: 'brand' },
  { label: 'Usuários', value: '12.480', accent: 'success' },
  { label: 'Conversão', value: '4,8%', accent: 'warning' },
];

const AVATARS = ['#465fff', '#12b76a', '#f79009', '#0ba5ec'];
const BARS = [42, 68, 55, 80, 62, 95, 74];

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .hero { scroll-margin-top: 5rem; background: linear-gradient(135deg, var(--color-brand-50), #fff 50%, var(--color-brand-100)); }
      :root.dark .hero { background: linear-gradient(135deg, #101828, #1a2231 50%, #101828); }
      .hero-blob1 { top: -10rem; right: -8rem; height: 24rem; width: 24rem; background: rgba(156,185,255,.4); filter: blur(64px); }
      .hero-blob2 { top: 10rem; left: -10rem; height: 24rem; width: 24rem; background: rgba(254,240,199,.6); filter: blur(64px); }
      .hero-container { max-width: 80rem; }
      .hero-avatar { height: 2rem; width: 2rem; border: 2px solid #fff; }
      :root.dark .hero-avatar { border-color: #1a2231; }
      .hero-avatars > * + * { margin-left: -.5rem; }
      .hero-bar { border-radius: .375rem .375rem 0 0; background: linear-gradient(to top, var(--color-brand-200), var(--color-brand-500)); }
      .hero-card-float { bottom: -1rem; left: -1rem; }
      .hero-cta-ghost:hover { background: var(--tx-border-subtle); }
    `,
  ],
  template: `
    <section id="hero" class="hero position-relative overflow-hidden">
      <div class="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style="z-index:-1">
        <div class="hero-blob1 position-absolute rounded-circle"></div>
        <div class="hero-blob2 position-absolute rounded-circle"></div>
      </div>

      <div class="hero-container mx-auto row align-items-center g-4 px-3 px-sm-4 py-5">
        <div class="col-lg-6 text-center text-lg-start">
          <span class="d-inline-flex align-items-center gap-2 rounded-pill border border-themed bg-brand-subtle px-3 py-1 small fw-medium text-brand">
            <app-icon name="zap" [size]="14" />
            Angular 19 + Bootstrap 5.3
          </span>

          <h1 class="mt-4 text-title-sm text-sm-title-md text-lg-title-lg fw-bold text-heading" style="line-height:1.15">
            O template admin que acelera seu próximo produto
          </h1>
          <p class="mx-auto mx-lg-0 mt-4 fs-6 text-muted-tx" style="max-width:36rem">
            Componentes prontos, dark mode, internacionalização e performance de primeira.
            Lance sua aplicação em dias, não meses.
          </p>

          <div class="mt-4 d-flex flex-column flex-sm-row align-items-center gap-3 justify-content-lg-start">
            <a routerLink="/register" class="btn btn-brand d-inline-flex w-100 w-sm-auto align-items-center justify-content-center gap-2 px-4 small fw-semibold shadow-theme-md focus-ring" style="height:3rem">
              <app-icon name="rocket" [size]="18" />
              Começar grátis
            </a>
            <a routerLink="/dashboard" class="hero-cta-ghost surface-card d-inline-flex w-100 w-sm-auto align-items-center justify-content-center gap-2 rounded-3 border border-themed px-4 small fw-semibold text-body text-decoration-none" style="height:3rem">
              Ver demo
              <app-icon name="chevron-right" [size]="18" />
            </a>
          </div>

          <div class="mt-4 d-flex flex-column flex-sm-row align-items-center gap-3 small text-muted-tx justify-content-lg-start">
            <div class="hero-avatars d-flex">
              @for (c of avatars; track c) {
                <span class="hero-avatar d-flex align-items-center justify-content-center rounded-circle text-white" [style.background]="c">
                  <app-icon name="user" [size]="14" />
                </span>
              }
            </div>
            <span>
              <strong class="text-heading">+2.000 equipes</strong> já constroem com a gente
            </span>
          </div>
        </div>

        <div class="col-lg-6 position-relative">
          <div class="surface-card rounded-4 border border-themed p-4 shadow-theme-lg">
            <div class="d-flex align-items-center gap-2 border-bottom border-themed pb-3">
              <span class="rounded-circle bg-danger" style="height:.75rem;width:.75rem"></span>
              <span class="rounded-circle bg-warning" style="height:.75rem;width:.75rem"></span>
              <span class="rounded-circle bg-success" style="height:.75rem;width:.75rem"></span>
              <span class="ms-2 small text-muted-tx">app.template.com</span>
            </div>

            <div class="mt-3 row g-2">
              @for (s of stats; track s.label) {
                <div class="col-4">
                  <div class="rounded-3 border border-themed p-3 h-100">
                    <p class="small text-muted-tx mb-0">{{ s.label }}</p>
                    <p class="mt-1 fs-5 fw-bold text-heading mb-0">{{ s.value }}</p>
                    <span
                      class="mt-1 d-inline-flex align-items-center gap-1 fw-medium"
                      style="font-size:11px"
                      [class]="s.accent === 'success' ? 'text-success' : s.accent === 'warning' ? 'text-warning' : 'text-brand'"
                    >
                      <app-icon name="trending-up" [size]="12" />
                      +12%
                    </span>
                  </div>
                </div>
              }
            </div>

            <div class="mt-3 rounded-3 border border-themed p-3">
              <div class="d-flex align-items-center justify-content-between">
                <p class="small fw-semibold text-heading mb-0">Visão geral</p>
                <span class="rounded-pill bg-brand-subtle px-2 py-1 fw-medium text-brand" style="font-size:11px">7 dias</span>
              </div>
              <div class="mt-3 d-flex align-items-end gap-2" style="height:8rem">
                @for (h of bars; track $index) {
                  <div class="hero-bar flex-grow-1" [style.height.%]="h"></div>
                }
              </div>
            </div>
          </div>

          <div class="hero-card-float position-absolute d-none d-sm-block rounded-3 border border-themed surface-card p-3 shadow-theme-lg">
            <div class="d-flex align-items-center gap-2">
              <span class="d-flex align-items-center justify-content-center rounded-3 bg-success-subtle text-success" style="height:2.25rem;width:2.25rem">
                <app-icon name="check" [size]="18" [strokeWidth]="2.5" />
              </span>
              <div>
                <p class="small fw-semibold text-heading mb-0">Deploy pronto</p>
                <p class="text-muted-tx mb-0" style="font-size:11px">build otimizado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSectionComponent {
  protected stats = STATS;
  protected avatars = AVATARS;
  protected bars = BARS;
}
