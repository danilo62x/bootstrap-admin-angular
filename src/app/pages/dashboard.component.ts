import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { StatsCardComponent } from '@app/components/ui/stats-card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

const REVENUE = [
  { label: 'Jan', value: 60, amount: '24.580' },
  { label: 'Fev', value: 75, amount: '32.910' },
  { label: 'Mar', value: 45, amount: '18.430' },
  { label: 'Abr', value: 88, amount: '41.220' },
  { label: 'Mai', value: 92, amount: '47.890' },
  { label: 'Jun', value: 70, amount: '29.110' },
];

const TRAFFIC = [
  { label: 'Google', visitors: '12.450', delta: '+8,4%', bg: 'bg-brand-subtle text-brand' },
  { label: 'Direto', visitors: '8.210', delta: '+3,1%', bg: 'bg-success-subtle text-success' },
  { label: 'Instagram', visitors: '4.870', delta: '+15,2%', bg: 'bg-warning-subtle text-warning' },
  { label: 'YouTube', visitors: '2.150', delta: '-1,8%', bg: 'bg-danger-subtle text-danger' },
  { label: 'Email', visitors: '1.320', delta: '+0,9%', bg: 'bg-info-subtle text-info' },
];

const ACTIVITY = [
  { id: 1, name: 'Marina Costa', initials: 'MC', product: 'Plano Pro', amount: '299,00', status: 'Pago', date: 'Hoje, 09:42' },
  { id: 2, name: 'Lucas Pereira', initials: 'LP', product: 'Plano Start', amount: '79,00', status: 'Pendente', date: 'Ontem, 18:11' },
  { id: 3, name: 'Aline Souza', initials: 'AS', product: 'Plano Pro', amount: '299,00', status: 'Pago', date: 'Ontem, 14:25' },
  { id: 4, name: 'Rafael Lima', initials: 'RL', product: 'Plano Enterprise', amount: '1.290,00', status: 'Recusado', date: '23 mai' },
  { id: 5, name: 'Bianca Rocha', initials: 'BR', product: 'Plano Start', amount: '79,00', status: 'Pago', date: '22 mai' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardComponent, StatsCardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .dash-bar-track { height: .75rem; background: var(--tx-border-subtle); }
      .dash-bar-fill { background: var(--color-brand-500); transition: width .3s; }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div class="d-flex flex-column gap-3 flex-sm-row align-items-sm-end justify-content-sm-between">
        <div>
          <h1 class="text-title-sm fw-bold text-heading">Dashboard</h1>
          <p class="mt-1 small text-muted-tx mb-0">Visão geral do desempenho dos últimos 30 dias.</p>
        </div>
        <div class="d-flex align-items-center gap-2">
          <select class="form-select surface-card border-themed text-body focus-ring" style="width:auto;height:2.5rem">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">
            <app-icon name="plus" [size]="16" /> Novo relatório
          </button>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Clientes" value="3.782" icon="users" accent="brand" trend="up" trendValue="11,01%" /></div>
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Pedidos" value="5.359" icon="shopping-bag" accent="success" trend="up" trendValue="9,05%" /></div>
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Receita" value="R$ 89.450" icon="dollar" accent="warning" trend="down" trendValue="2,3%" /></div>
        <div class="col-12 col-sm-6 col-xl-3"><app-stats-card title="Produtos" value="1.245" icon="package" accent="info" trend="up" trendValue="4,8%" /></div>
      </div>

      <div class="row g-4">
        <div class="col-12 col-xl-8">
          <app-card title="Receita mensal" subtitle="Comparativo do trimestre" icon="chart">
            <div class="d-flex flex-column gap-3">
              @for (row of revenue; track row.label) {
                <div class="d-flex align-items-center gap-3">
                  <span class="small fw-medium text-muted-tx" style="width:3rem">{{ row.label }}</span>
                  <div class="dash-bar-track d-flex flex-grow-1 overflow-hidden rounded-pill">
                    <div class="dash-bar-fill" [style.width.%]="row.value"></div>
                  </div>
                  <span class="text-end small fw-medium text-heading" style="width:5rem">R$ {{ row.amount }}</span>
                </div>
              }
            </div>
          </app-card>
        </div>

        <div class="col-12 col-xl-4">
          <app-card title="Origens de tráfego" subtitle="Top 5 canais" icon="globe">
            <ul class="d-flex flex-column gap-3 list-unstyled mb-0">
              @for (src of traffic; track src.label) {
                <li class="d-flex align-items-center justify-content-between">
                  <div class="d-flex align-items-center gap-3">
                    <span class="d-flex align-items-center justify-content-center rounded-3 small fw-bold" style="height:2.25rem;width:2.25rem" [class]="src.bg">
                      {{ src.label.charAt(0) }}
                    </span>
                    <div>
                      <p class="small fw-medium text-heading mb-0">{{ src.label }}</p>
                      <p class="small text-muted-tx mb-0">{{ src.visitors }} visitantes</p>
                    </div>
                  </div>
                  <span class="small fw-semibold" [class]="src.delta.startsWith('-') ? 'text-danger' : 'text-success'">{{ src.delta }}</span>
                </li>
              }
            </ul>
          </app-card>
        </div>
      </div>

      <app-card title="Atividade recente" subtitle="Últimas transações registradas" icon="dollar">
        <div class="table-responsive">
          <table class="table align-middle small mb-0 text-body">
            <thead class="border-bottom border-themed text-uppercase text-muted-tx">
              <tr>
                <th class="py-3 pe-4 fw-medium">Cliente</th>
                <th class="py-3 pe-4 fw-medium">Produto</th>
                <th class="py-3 pe-4 fw-medium">Valor</th>
                <th class="py-3 pe-4 fw-medium">Status</th>
                <th class="py-3 pe-4 fw-medium">Data</th>
              </tr>
            </thead>
            <tbody>
              @for (row of activity; track row.id) {
                <tr class="text-body border-bottom border-themed">
                  <td class="py-3 pe-4">
                    <div class="d-flex align-items-center gap-3">
                      <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand-subtle small fw-semibold text-brand" style="height:2rem;width:2rem">{{ row.initials }}</span>
                      <span class="text-heading">{{ row.name }}</span>
                    </div>
                  </td>
                  <td class="py-3 pe-4">{{ row.product }}</td>
                  <td class="py-3 pe-4 fw-medium text-heading">R$ {{ row.amount }}</td>
                  <td class="py-3 pe-4">
                    <span class="d-inline-flex rounded-pill px-2 py-1 small fw-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pe-4 text-muted-tx">{{ row.date }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class DashboardPageComponent implements OnInit {
  private ui = inject(UiService);

  protected revenue = REVENUE;
  protected traffic = TRAFFIC;
  protected activity = ACTIVITY;

  ngOnInit() {
    this.ui.setPageTitle('Dashboard');
  }

  statusClass(status: string) {
    if (status === 'Pago') return 'bg-success-subtle text-success';
    if (status === 'Pendente') return 'bg-warning-subtle text-warning';
    return 'bg-danger-subtle text-danger';
  }
}
