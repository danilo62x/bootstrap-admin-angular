import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Feature {
  icon: string;
  color: string;
  title: string;
  desc: string;
}

const FEATURES: Feature[] = [
  {
    icon: 'zap',
    color: '#465fff',
    title: 'Performance de ponta',
    desc: 'Build com Angular 19 esbuild. Code-splitting automático e carregamento instantâneo.',
  },
  {
    icon: 'grid',
    color: '#0ba5ec',
    title: 'Componentes prontos',
    desc: 'Dezenas de componentes acessíveis e reutilizáveis para montar telas em minutos.',
  },
  {
    icon: 'globe',
    color: '#12b76a',
    title: 'Internacionalização',
    desc: 'Suporte a múltiplos idiomas com transloco. Troque a língua sem recarregar a página.',
  },
  {
    icon: 'moon',
    color: '#7c3aed',
    title: 'Dark mode nativo',
    desc: 'Tema claro e escuro com tokens de design consistentes em toda a interface.',
  },
  {
    icon: 'shield',
    color: '#f79009',
    title: 'Segurança em primeiro lugar',
    desc: 'Autenticação, rotas protegidas e boas práticas de segurança já configuradas.',
  },
  {
    icon: 'package',
    color: '#f04438',
    title: 'PWA pronto',
    desc: 'Instalável, com suporte offline e cache inteligente para uma experiência de app.',
  },
];

@Component({
  selector: 'app-features-section',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .ft-sec { scroll-margin-top: 5rem; }
      .ft-container { max-width: 80rem; }
      .ft-card { transition: transform .2s, box-shadow .2s; }
      .ft-card:hover { transform: translateY(-.25rem); box-shadow: var(--shadow-theme-lg); }
      .ft-icon { transition: transform .2s; }
      .ft-card:hover .ft-icon { transform: scale(1.1); }
      .ft-eyebrow { letter-spacing: .05em; }
    `,
  ],
  template: `
    <section id="features" class="ft-sec py-5">
      <div class="ft-container mx-auto px-3 px-sm-4">
        <div class="mx-auto text-center" style="max-width:42rem">
          <span class="ft-eyebrow small fw-semibold text-uppercase text-brand">Recursos</span>
          <h2 class="mt-2 text-title-sm text-md-title-md fw-bold text-heading">
            Tudo que você precisa para construir
          </h2>
          <p class="mt-3 fs-6 text-muted-tx">
            Uma base sólida e moderna para o seu próximo painel administrativo ou SaaS.
          </p>
        </div>

        <div class="mt-5 row g-4">
          @for (f of features; track f.title) {
            <div class="col-12 col-sm-6 col-lg-4">
              <div class="ft-card surface-card rounded-4 border border-themed p-4 shadow-theme-sm h-100">
                <div
                  class="ft-icon d-flex align-items-center justify-content-center rounded-3"
                  style="height:3rem;width:3rem"
                  [style.background]="f.color + '22'"
                  [style.color]="f.color"
                >
                  <app-icon [name]="f.icon" [size]="24" />
                </div>
                <h3 class="mt-4 fs-5 fw-bold text-heading">{{ f.title }}</h3>
                <p class="mt-2 small text-muted-tx">{{ f.desc }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class FeaturesSectionComponent {
  protected features = FEATURES;
}
