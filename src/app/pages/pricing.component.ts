import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

const PLANS = [
  {
    key: 'start',
    name: 'Start',
    desc: 'Ideal para começar com o pé direito',
    icon: 'zap',
    color: '#0ba5ec',
    priceMonthly: 49,
    priceAnnual: 39,
    cta: 'Começar grátis',
    featured: false,
    features: [
      { text: 'Até 3 usuários', included: true },
      { text: '5 GB de armazenamento', included: true },
      { text: 'Suporte por email', included: true },
      { text: 'API access', included: false },
    ],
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
      { text: 'Até 15 usuários', included: true },
      { text: '100 GB de armazenamento', included: true },
      { text: 'Suporte prioritário 24/5', included: true },
      { text: 'API access completo', included: true },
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
      { text: 'Usuários ilimitados', included: true },
      { text: 'Armazenamento ilimitado', included: true },
      { text: 'Suporte dedicado 24/7', included: true },
      { text: 'SLA 99,99%', included: true },
    ],
  },
];

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .pr-toggle-btn { background: transparent; border: 0; transition: all .15s; }
      .pr-card.featured { border-color: var(--color-brand-500) !important; box-shadow: var(--shadow-theme-lg); }
      .pr-badge { top: -.75rem; left: 50%; transform: translateX(-50%); letter-spacing: .05em; }
      .pr-cta-ghost:hover { background: var(--tx-border-subtle); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-5">
      <div class="text-center">
        <h1 class="text-title-md fw-bold text-heading">Planos & Preços</h1>
        <p class="mx-auto mt-3 fs-6 text-muted-tx" style="max-width:42rem">
          Escolha o plano ideal para sua empresa. Sem taxas ocultas. Cancele quando quiser.
        </p>
        <div class="surface-card mt-4 d-inline-flex align-items-center gap-3 rounded-pill border border-themed p-1">
          <button type="button" class="pr-toggle-btn rounded-pill px-4 py-1 small fw-medium" [class]="!annual() ? 'bg-brand text-white shadow-theme-sm' : 'text-body'" (click)="annual.set(false)">Mensal</button>
          <button type="button" class="pr-toggle-btn d-flex align-items-center gap-2 rounded-pill px-4 py-1 small fw-medium" [class]="annual() ? 'bg-brand text-white shadow-theme-sm' : 'text-body'" (click)="annual.set(true)">
            Anual
            <span class="rounded-pill bg-success-subtle px-2 fw-bold text-success" style="font-size:10px">-20%</span>
          </button>
        </div>
      </div>

      <div class="row g-4">
        @for (plan of plans; track plan.key) {
          <div class="col-12 col-md-6 col-xl-4">
          <div class="pr-card surface-card position-relative d-flex flex-column rounded-4 border p-4 h-100" [class]="plan.featured ? 'featured' : 'border-themed shadow-theme-sm'">
            @if (plan.featured) {
              <div class="pr-badge position-absolute rounded-pill bg-brand px-3 py-1 fw-bold text-uppercase text-white" style="font-size:10px">Mais popular</div>
            }
            <div class="d-flex align-items-center justify-content-center rounded-3" style="height:3rem;width:3rem" [style.background]="plan.color + '22'" [style.color]="plan.color">
              <app-icon [name]="plan.icon" [size]="22" />
            </div>
            <h3 class="mt-3 fs-4 fw-bold text-heading">{{ plan.name }}</h3>
            <p class="mt-1 small text-muted-tx">{{ plan.desc }}</p>
            <div class="mt-3 d-flex align-items-baseline gap-1">
              <span class="small text-muted-tx">R$</span>
              <span class="fw-bold text-heading" style="font-size:2.25rem">{{ annual() ? plan.priceAnnual : plan.priceMonthly }}</span>
              <span class="small text-muted-tx">/mês</span>
            </div>
            <p class="mt-1 small text-muted-tx">{{ annual() ? 'Cobrado anualmente' : 'Pagamento mensal' }}</p>
            <button type="button" class="mt-3 d-inline-flex w-100 align-items-center justify-content-center gap-2 rounded-3 small fw-medium" style="height:2.75rem" [class]="plan.featured ? 'btn btn-brand' : 'pr-cta-ghost border border-themed text-body'" (click)="ui.notifySuccess('Plano ' + plan.name + ' selecionado!')">
              {{ plan.cta }}
            </button>
            <ul class="mt-4 d-flex flex-column gap-3 border-top border-themed pt-4 list-unstyled mb-0">
              @for (feat of plan.features; track feat.text) {
                <li class="d-flex align-items-start gap-3 small">
                  <app-icon [name]="feat.included ? 'check' : 'x'" [size]="16" [strokeWidth]="2.5" [class]="feat.included ? 'flex-shrink-0 text-success' : 'flex-shrink-0 text-muted-tx'" />
                  <span [class]="feat.included ? 'text-body' : 'text-muted-tx text-decoration-line-through'">{{ feat.text }}</span>
                </li>
              }
            </ul>
          </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class PricingPageComponent implements OnInit {
  protected ui = inject(UiService);
  protected plans = PLANS;
  protected annual = signal(false);

  ngOnInit() {
    this.ui.setPageTitle('Planos & Preços');
  }
}
