import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { StatsCardComponent } from '@app/components/ui/stats-card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface HistoryRow {
  id: string;
  date: string;
  desc: string;
  amount: string;
  status: string;
}

const HISTORY: HistoryRow[] = [
  { id: '2026-0042', date: '28/05/2026', desc: 'Plano Pro — assinatura anual', amount: '1.752,90', status: 'Pendente' },
  { id: '2026-0031', date: '28/04/2026', desc: 'Usuários adicionais (5 assentos)', amount: '145,00', status: 'Pago' },
  { id: '2026-0024', date: '28/03/2026', desc: 'Plano Pro — mensalidade', amount: '129,00', status: 'Pago' },
  { id: '2026-0018', date: '28/02/2026', desc: 'Armazenamento extra (250 GB)', amount: '98,00', status: 'Pago' },
  { id: '2026-0009', date: '28/01/2026', desc: 'Plano Pro — mensalidade', amount: '129,00', status: 'Pago' },
  { id: '2025-0312', date: '28/12/2025', desc: 'Plano Start — mensalidade', amount: '79,00', status: 'Reembolsado' },
];

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CardComponent, StatsCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .cc-card { background: linear-gradient(135deg, var(--color-brand-600), var(--color-brand-700)); }
      .dl-btn { background: transparent; border: 0; }
      .dl-btn:hover { background: var(--color-brand-50); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Cobrança</h1>
        <p class="mt-1 small text-muted-tx mb-0">Gerencie seu plano, forma de pagamento e histórico de faturas.</p>
      </div>

      <!-- Plan + payment method -->
      <div class="row g-4">
        <div class="col-12 col-lg-8">
          <app-card title="Plano atual" subtitle="Detalhes da sua assinatura" icon="rocket">
            <div class="d-flex flex-column gap-4 flex-sm-row align-items-sm-start justify-content-sm-between">
              <div>
                <div class="d-flex align-items-center gap-2">
                  <h3 class="fs-4 fw-bold text-heading mb-0">Plano Pro</h3>
                  <span class="rounded-pill bg-brand-subtle px-2 py-1 small fw-semibold text-brand">Ativo</span>
                </div>
                <p class="mt-2 d-flex align-items-baseline gap-1 mb-0">
                  <span class="small text-muted-tx">R$</span>
                  <span class="fs-2 fw-bold text-heading">129</span>
                  <span class="small text-muted-tx">/mês</span>
                </p>
                <p class="mt-2 d-flex align-items-center gap-2 small text-muted-tx mb-0">
                  <app-icon name="info" [size]="16" class="text-brand" />
                  Renova em <span class="fw-medium text-body">28/06/2026</span>
                </p>
              </div>
              <div class="d-flex flex-column gap-2 align-items-sm-end">
                <button type="button" (click)="ui.notifySuccess('Upgrade de plano iniciado!')" class="btn btn-brand d-inline-flex align-items-center justify-content-center gap-2" style="height:2.5rem">
                  <app-icon name="trending-up" [size]="16" /> Fazer upgrade
                </button>
                <button type="button" (click)="ui.notifySuccess('Abrindo gerenciamento do plano...')" class="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center gap-2" style="height:2.5rem">
                  <app-icon name="settings" [size]="16" /> Gerenciar
                </button>
              </div>
            </div>

            <div class="mt-4 row g-4 border-top border-themed pt-4">
              <div class="col-6 col-sm-4">
                <p class="small text-uppercase text-muted-tx mb-0">Usuários</p>
                <p class="mt-1 small fw-semibold text-heading mb-0">12 / 15</p>
              </div>
              <div class="col-6 col-sm-4">
                <p class="small text-uppercase text-muted-tx mb-0">Armazenamento</p>
                <p class="mt-1 small fw-semibold text-heading mb-0">68 / 100 GB</p>
              </div>
              <div class="col-6 col-sm-4">
                <p class="small text-uppercase text-muted-tx mb-0">Próx. cobrança</p>
                <p class="mt-1 small fw-semibold text-heading mb-0">R$ 129,00</p>
              </div>
            </div>
          </app-card>
        </div>

        <div class="col-12 col-lg-4">
          <app-card title="Forma de pagamento" subtitle="Cartão principal" icon="dollar">
            <div class="cc-card position-relative overflow-hidden rounded-4 p-4 text-white shadow-theme-md">
              <div class="position-absolute rounded-circle" style="right:-2rem;top:-2rem;height:7rem;width:7rem;background:rgba(255,255,255,.1)"></div>
              <div class="position-absolute rounded-circle" style="bottom:-2.5rem;left:-1.5rem;height:7rem;width:7rem;background:rgba(255,255,255,.05)"></div>
              <div class="position-relative d-flex align-items-center justify-content-between">
                <span class="small fw-medium opacity-90">Acme Tecnologia</span>
                <app-icon name="dollar" [size]="20" class="opacity-90" />
              </div>
              <div class="position-relative mt-4 d-flex align-items-center justify-content-center rounded-2" style="height:1.75rem;width:2.75rem;background:rgba(255,255,255,.25)">
                <div class="rounded-1" style="height:1rem;width:1.75rem;background:rgba(255,255,255,.4)"></div>
              </div>
              <p class="position-relative mt-3 font-monospace fs-5" style="letter-spacing:.2em">•••• •••• •••• 4242</p>
              <div class="position-relative mt-3 d-flex align-items-end justify-content-between">
                <div>
                  <p class="text-uppercase opacity-75 mb-0" style="font-size:10px">Titular</p>
                  <p class="small fw-medium mb-0">Marina Costa</p>
                </div>
                <div class="text-end">
                  <p class="text-uppercase opacity-75 mb-0" style="font-size:10px">Validade</p>
                  <p class="small fw-medium mb-0">09/28</p>
                </div>
              </div>
            </div>

            <button type="button" (click)="ui.notifySuccess('Atualização da forma de pagamento iniciada!')" class="btn btn-outline-secondary mt-3 d-inline-flex w-100 align-items-center justify-content-center gap-2" style="height:2.5rem">
              <app-icon name="edit" [size]="16" /> Atualizar
            </button>
          </app-card>
        </div>
      </div>

      <!-- Usage stats -->
      <div class="row g-4">
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Gasto este mês" value="R$ 1.752,90" icon="dollar" accent="brand" trend="up" trendValue="6,2%" /></div>
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Faturas pagas" value="18" icon="check" accent="success" trend="up" trendValue="2" /></div>
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Pendente" value="R$ 1.752,90" icon="tag" accent="warning" /></div>
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Créditos" value="R$ 90,00" icon="trending-up" accent="info" trend="up" trendValue="100%" /></div>
      </div>

      <!-- Billing history -->
      <app-card title="Histórico de cobrança" subtitle="Faturas e pagamentos recentes" icon="tables">
        <div class="table-responsive">
          <table class="table align-middle small mb-0 text-body">
            <thead class="border-bottom border-themed text-uppercase text-muted-tx">
              <tr>
                <th class="py-3 pe-4 fw-medium">Data</th>
                <th class="py-3 pe-4 fw-medium">Descrição</th>
                <th class="py-3 pe-4 fw-medium">Valor</th>
                <th class="py-3 pe-4 fw-medium">Status</th>
                <th class="py-3 pe-4 text-end fw-medium">Fatura</th>
              </tr>
            </thead>
            <tbody>
              @for (row of history; track row.id) {
                <tr class="text-body border-bottom border-themed">
                  <td class="py-3 pe-4 text-muted-tx">{{ row.date }}</td>
                  <td class="py-3 pe-4 fw-medium text-heading">{{ row.desc }}</td>
                  <td class="py-3 pe-4">R$ {{ row.amount }}</td>
                  <td class="py-3 pe-4">
                    <span class="d-inline-flex rounded-pill px-2 py-1 small fw-medium" [class]="statusClass(row.status)">
                      {{ row.status }}
                    </span>
                  </td>
                  <td class="py-3 pe-4">
                    <div class="d-flex justify-content-end">
                      <button type="button" (click)="ui.notifySuccess('Baixando fatura #' + row.id + '...')" class="dl-btn d-inline-flex align-items-center gap-2 rounded-2 px-2 py-1 small fw-medium text-brand">
                        <app-icon name="download" [size]="14" /> #{{ row.id }}
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class BillingPageComponent {
  protected ui = inject(UiService);
  protected history = HISTORY;

  constructor() {
    this.ui.setPageTitle('Cobrança');
  }

  protected statusClass(status: string): string {
    if (status === 'Pago') return 'bg-success-subtle text-success';
    if (status === 'Pendente') return 'bg-warning-subtle text-warning';
    return 'bg-danger-subtle text-danger';
  }
}
