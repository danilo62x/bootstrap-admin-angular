import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Row {
  id: string;
  customer: string;
  amount: string;
  status: string;
  date: string;
}

const ROWS: Row[] = [
  { id: '1', customer: 'Marina Costa', amount: '299,00', status: 'Pago', date: '25/05/2026' },
  { id: '2', customer: 'Lucas Pereira', amount: '79,00', status: 'Pendente', date: '24/05/2026' },
  { id: '3', customer: 'Aline Souza', amount: '299,00', status: 'Pago', date: '24/05/2026' },
  { id: '4', customer: 'Rafael Lima', amount: '1.290,00', status: 'Cancelado', date: '23/05/2026' },
  { id: '5', customer: 'Bianca Rocha', amount: '79,00', status: 'Pago', date: '22/05/2026' },
  { id: '6', customer: 'Pedro Alves', amount: '129,00', status: 'Pendente', date: '21/05/2026' },
  { id: '7', customer: 'Carla Mendes', amount: '299,00', status: 'Pago', date: '20/05/2026' },
];

@Component({
  selector: 'app-tables',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .tbl-search-icon { left: .75rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
      .tbl-search { padding-left: 2.25rem; background: var(--tx-border-subtle); height: 2.25rem; width: 11rem; }
      .icon-act { background: transparent; border: 0; color: var(--tx-text-muted); }
      .icon-act:hover { background: var(--tx-border-subtle); color: var(--color-brand-500); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Tabelas</h1>
        <p class="mt-1 small text-muted-tx mb-0">Listagens com filtros, paginação e seleção múltipla.</p>
      </div>

      <app-card title="Pedidos" subtitle="Filtre por status e pesquise por cliente" icon="tables" [hasHeaderSlot]="true">
        <div card-toolbar class="d-flex align-items-center gap-2">
          <div class="position-relative">
            <span class="tbl-search-icon position-absolute text-muted-tx">
              <app-icon name="search" [size]="16" />
            </span>
            <input [(ngModel)]="search" placeholder="Buscar..." class="tbl-search form-control border-themed text-body focus-ring" />
          </div>
          <select [(ngModel)]="statusFilter" class="form-select surface-card border-themed text-body focus-ring" style="width:auto;height:2.25rem">
            <option value="">Todos</option>
            <option value="Pago">Pago</option>
            <option value="Pendente">Pendente</option>
            <option value="Cancelado">Cancelado</option>
          </select>
        </div>

        @if (selected().length > 0) {
          <div class="mb-3 d-flex align-items-center justify-content-between rounded-3 bg-brand-subtle px-4 py-2 small">
            <span class="fw-medium text-brand">
              {{ selected().length }} {{ selected().length === 1 ? 'pedido selecionado' : 'pedidos selecionados' }}
            </span>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-primary">Exportar</button>
              <button class="btn btn-sm btn-outline-danger">Excluir</button>
            </div>
          </div>
        }

        <div class="table-responsive">
          <table class="table align-middle small mb-0 text-body">
            <thead class="border-bottom border-themed text-uppercase text-muted-tx">
              <tr>
                <th class="py-3" style="width:3rem">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleAll()" class="form-check-input mt-0" />
                </th>
                <th class="py-3 pe-4 fw-medium">Pedido</th>
                <th class="py-3 pe-4 fw-medium">Cliente</th>
                <th class="py-3 pe-4 fw-medium">Valor</th>
                <th class="py-3 pe-4 fw-medium">Status</th>
                <th class="py-3 pe-4 fw-medium">Data</th>
                <th class="py-3 pe-4 text-end fw-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              @for (row of filtered(); track row.id) {
                <tr class="text-body border-bottom border-themed">
                  <td class="py-3">
                    <input type="checkbox" [checked]="selected().includes(row.id)" (change)="toggleRow(row.id)" class="form-check-input mt-0" />
                  </td>
                  <td class="py-3 pe-4 font-monospace small text-muted-tx">#{{ row.id.padStart(5, '0') }}</td>
                  <td class="py-3 pe-4 fw-medium text-heading">{{ row.customer }}</td>
                  <td class="py-3 pe-4">R$ {{ row.amount }}</td>
                  <td class="py-3 pe-4">
                    <span class="d-inline-flex rounded-pill px-2 py-1 small fw-medium" [class]="statusClass(row.status)">{{ row.status }}</span>
                  </td>
                  <td class="py-3 pe-4 text-muted-tx">{{ row.date }}</td>
                  <td class="py-3 pe-4">
                    <div class="d-flex align-items-center justify-content-end gap-1">
                      <button class="icon-act rounded-2 p-1"><app-icon name="eye" [size]="16" /></button>
                      <button class="icon-act rounded-2 p-1"><app-icon name="edit" [size]="16" /></button>
                      <button class="icon-act rounded-2 p-1"><app-icon name="trash" [size]="16" /></button>
                    </div>
                  </td>
                </tr>
              }
              @if (filtered().length === 0) {
                <tr>
                  <td colspan="7" class="py-4 text-center small text-muted-tx">Nenhum registro encontrado.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </app-card>
    </div>
  `,
})
export class TablesPageComponent implements OnInit {
  private ui = inject(UiService);

  search = '';
  statusFilter = '';
  selected = signal<string[]>([]);

  filtered = computed(() => {
    return ROWS.filter((r) => {
      if (this.search && !r.customer.toLowerCase().includes(this.search.toLowerCase())) return false;
      if (this.statusFilter && r.status !== this.statusFilter) return false;
      return true;
    });
  });

  allSelected = computed(() => {
    const f = this.filtered();
    return f.length > 0 && f.every((r) => this.selected().includes(r.id));
  });

  ngOnInit() {
    this.ui.setPageTitle('Tabelas');
  }

  toggleAll() {
    if (this.allSelected()) this.selected.set([]);
    else this.selected.set(this.filtered().map((r) => r.id));
  }

  toggleRow(id: string) {
    this.selected.update((arr) => (arr.includes(id) ? arr.filter((s) => s !== id) : [...arr, id]));
  }

  statusClass(status: string) {
    if (status === 'Pago') return 'bg-success-subtle text-success';
    if (status === 'Pendente') return 'bg-warning-subtle text-warning';
    return 'bg-danger-subtle text-danger';
  }
}
