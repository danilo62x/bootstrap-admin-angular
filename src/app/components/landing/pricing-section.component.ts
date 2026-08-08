import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Plan {
  key: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
  priceMonthly: number;
  priceAnnual: number;
  cta: string;
  featured: boolean;
  features: string[];
}

const PLANS: Plan[] = [
  {
    key: 'starter',
    name: 'Starter',
    desc: 'Ideal para começar com o pé direito',
    icon: 'zap',
    color: '#0ba5ec',
    priceMonthly: 49,
    priceAnnual: 39,
    cta: 'Começar grátis',
    featured: false,
    features: ['Até 3 usuários', '5 GB de armazenamento', 'Suporte por email', 'Relatórios básicos'],
  },
  {
    key: 'pro',
    name: 'Pro',
    desc: 'Para times em crescimento',
    icon: 'rocket',
    color: '#465fff',
    priceMonthly: 129,
    priceAnnual: 103,
    cta: 'Assinar Pro',
    featured: true,
    features: [
      'Até 15 usuários',
      '100 GB de armazenamento',
      'Suporte prioritário 24/5',
      'Relatórios avançados',
      'API access completo',
    ],
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    desc: 'Para grandes organizações',
    icon: 'shield',
    color: '#7c3aed',
    priceMonthly: 399,
    priceAnnual: 319,
    cta: 'Falar com vendas',
    featured: false,
    features: [
      'Usuários ilimitados',
      'Armazenamento ilimitado',
      'Suporte dedicado 24/7',
      'SSO e audit logs',
      'SLA 99,99%',
    ],
  },
];

@Component({
  selector: 'app-pricing-section',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .pr-sec { scroll-margin-top: 5rem; background: var(--tx-border-subtle); }
      .pr-container { max-width: 80rem; }
      .pr-eyebrow { letter-spacing: .05em; }
      .pr-toggle-btn { background: transparent; border: 0; transition: all .15s; }
      .pr-card.featured { border-color: var(--color-brand-500) !important; box-shadow: var(--shadow-theme-lg); }
      @media (min-width: 1200px) { .pr-card.featured { transform: translateY(-.5rem); } }
      .pr-badge { top: -.75rem; left: 50%; transform: translateX(-50%); letter-spacing: .05em; }
      .pr-cta-ghost:hover { background: var(--tx-border-subtle); }
    `,
  ],
  template: `
    <section id="pricing" class="pr-sec py-5">
      <div class="pr-container mx-auto px-3 px-sm-4">
        <div class="mx-auto text-center" style="max-width:42rem">
          <span class="pr-eyebrow small fw-semibold text-uppercase text-brand">Preços</span>
          <h2 class="mt-2 text-title-sm text-md-title-md fw-bold text-heading">Planos para cada estágio</h2>
          <p class="mt-3 fs-6 text-muted-tx">Sem taxas ocultas. Cancele quando quiser.</p>

          <div class="surface-card mt-4 d-inline-flex align-items-center gap-3 rounded-pill border border-themed p-1">
            <button
              type="button"
              class="pr-toggle-btn rounded-pill px-4 py-1 small fw-medium"
              [class]="!annual() ? 'bg-brand text-white shadow-theme-sm' : 'text-body'"
              (click)="annual.set(false)"
            >
              Mensal
            </button>
            <button
              type="button"
              class="pr-toggle-btn d-flex align-items-center gap-2 rounded-pill px-4 py-1 small fw-medium"
              [class]="annual() ? 'bg-brand text-white shadow-theme-sm' : 'text-body'"
              (click)="annual.set(true)"
            >
              Anual
              <span class="rounded-pill bg-success-subtle px-2 fw-bold text-success" style="font-size:10px">-20%</span>
            </button>
          </div>
        </div>

        <div class="mt-5 row g-4">
          @for (plan of plans; track plan.key) {
            <div class="col-12 col-md-6 col-xl-4">
              <div
                class="pr-card surface-card position-relative d-flex flex-column rounded-4 border p-4 h-100"
                [class]="plan.featured ? 'featured' : 'border-themed shadow-theme-sm'"
              >
                @if (plan.featured) {
                  <div class="pr-badge position-absolute rounded-pill bg-brand px-3 py-1 fw-bold text-uppercase text-white" style="font-size:10px">
                    Popular
                  </div>
                }

                <div
                  class="d-flex align-items-center justify-content-center rounded-3"
                  style="height:3rem;width:3rem"
                  [style.background]="plan.color + '22'"
                  [style.color]="plan.color"
                >
                  <app-icon [name]="plan.icon" [size]="22" />
                </div>

                <h3 class="mt-3 fs-4 fw-bold text-heading">{{ plan.name }}</h3>
                <p class="mt-1 small text-muted-tx">{{ plan.desc }}</p>

                <div class="mt-3 d-flex align-items-baseline gap-1">
                  <span class="small text-muted-tx">R$</span>
                  <span class="fw-bold text-heading" style="font-size:2.25rem">
                    {{ annual() ? plan.priceAnnual : plan.priceMonthly }}
                  </span>
                  <span class="small text-muted-tx">/mês</span>
                </div>
                <p class="mt-1 small text-muted-tx">
                  {{ annual() ? 'Cobrado anualmente (R$ ' + plan.priceAnnual * 12 + '/ano)' : 'Pagamento mensal' }}
                </p>

                <a
                  routerLink="/register"
                  class="mt-3 d-inline-flex w-100 align-items-center justify-content-center gap-2 rounded-3 small fw-medium text-decoration-none"
                  style="height:2.75rem"
                  [class]="plan.featured ? 'btn btn-brand' : 'pr-cta-ghost border border-themed text-body'"
                >
                  {{ plan.cta }}
                </a>

                <ul class="mt-4 d-flex flex-column gap-3 border-top border-themed pt-4 list-unstyled mb-0">
                  @for (feat of plan.features; track feat) {
                    <li class="d-flex align-items-start gap-3 small">
                      <app-icon name="check" [size]="16" [strokeWidth]="2.5" class="flex-shrink-0 text-success" />
                      <span class="text-body">{{ feat }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class PricingSectionComponent {
  protected plans = PLANS;
  protected annual = signal(false);
}
