import { ChangeDetectionStrategy, Component, ElementRef, HostListener, OnInit, inject, signal, viewChild } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { ModalComponent } from '@app/components/ui/modal.component';

const PROGRESS = [
  { label: 'Vendas mensais', value: 72, color: 'var(--color-brand-500)' },
  { label: 'Meta de novos clientes', value: 45, color: 'var(--color-success-500)' },
  { label: 'Engajamento', value: 88, color: 'var(--color-warning-500)' },
  { label: 'Devoluções', value: 12, color: 'var(--color-error-500)' },
];

@Component({
  selector: 'app-components',
  standalone: true,
  imports: [CardComponent, IconComponent, ModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [`.prog-track { height: .5rem; background: var(--tx-border-subtle); }`],
  template: `
    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Componentes</h1>
        <p class="mt-1 small text-muted-tx mb-0">Biblioteca completa de UI: botões, badges, alertas, modais e mais.</p>
      </div>

      <app-card title="Botões" subtitle="Variações de cor, tamanho e estado" icon="grid">
        <div class="d-flex flex-wrap gap-3">
          <button class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">Primário</button>
          <button class="btn btn-outline-secondary surface-card d-inline-flex align-items-center gap-2" style="height:2.5rem">Secundário</button>
          <button class="btn btn-success d-inline-flex align-items-center gap-2" style="height:2.5rem">Sucesso</button>
          <button class="btn btn-warning d-inline-flex align-items-center gap-2 text-white" style="height:2.5rem">Aviso</button>
          <button class="btn btn-danger d-inline-flex align-items-center gap-2" style="height:2.5rem">Perigo</button>
          <button class="btn d-inline-flex align-items-center gap-2 text-brand" style="height:2.5rem">Ghost</button>
        </div>
        <div class="mt-4 d-flex flex-wrap align-items-center gap-3 border-top border-themed pt-4">
          <button class="btn btn-brand btn-sm">XS</button>
          <button class="btn btn-brand btn-sm">SM</button>
          <button class="btn btn-brand">MD</button>
          <button class="btn btn-brand btn-lg">LG</button>
          <button class="btn btn-brand btn-lg fs-5">XL</button>
        </div>
      </app-card>

      <div class="row g-4">
        <div class="col-12 col-xl-6">
          <app-card title="Badges & Tags" icon="tag">
            <div class="d-flex flex-wrap gap-2">
              <span class="d-inline-flex rounded-pill bg-brand-subtle px-3 py-1 small fw-medium text-brand">Primário</span>
              <span class="d-inline-flex rounded-pill bg-success-subtle px-3 py-1 small fw-medium text-success">Sucesso</span>
              <span class="d-inline-flex rounded-pill bg-warning-subtle px-3 py-1 small fw-medium text-warning">Aviso</span>
              <span class="d-inline-flex rounded-pill bg-danger-subtle px-3 py-1 small fw-medium text-danger">Perigo</span>
              <span class="d-inline-flex rounded-pill bg-info-subtle px-3 py-1 small fw-medium text-info">Info</span>
              <span class="d-inline-flex rounded-pill bg-secondary-subtle px-3 py-1 small fw-medium text-secondary-emphasis">Neutro</span>
            </div>
          </app-card>
        </div>
        <div class="col-12 col-xl-6">
          <app-card title="Avatares" icon="user">
            <div class="d-flex align-items-end gap-3">
              <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fw-bold text-white" style="height:1.75rem;width:1.75rem;font-size:10px">XS</span>
              <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fw-bold text-white" style="height:2.25rem;width:2.25rem;font-size:.75rem">SM</span>
              <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fw-bold text-white" style="height:2.75rem;width:2.75rem;font-size:.875rem">MD</span>
              <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fw-bold text-white" style="height:3.5rem;width:3.5rem;font-size:1rem">LG</span>
              <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fw-bold text-white" style="height:4rem;width:4rem;font-size:1.125rem">XL</span>
            </div>
          </app-card>
        </div>
      </div>

      <app-card title="Barras de progresso" icon="chart">
        <div class="d-flex flex-column gap-4">
          @for (p of progress; track p.label) {
            <div>
              <div class="mb-1 d-flex align-items-center justify-content-between small">
                <span class="fw-medium text-heading">{{ p.label }}</span>
                <span class="text-muted-tx">{{ p.value }}%</span>
              </div>
              <div class="prog-track overflow-hidden rounded-pill">
                <div class="h-100 rounded-pill" style="transition:width .3s" [style.width.%]="p.value" [style.background]="p.color"></div>
              </div>
            </div>
          }
        </div>
      </app-card>

      <app-card title="Alertas" icon="info">
        <div class="d-flex flex-column gap-3">
          <div class="d-flex align-items-start gap-3 rounded-3 border border-success-subtle bg-success-subtle p-3">
            <app-icon name="check" [size]="20" class="flex-shrink-0 text-success" [strokeWidth]="2.5" />
            <div class="flex-grow-1">
              <p class="small fw-medium text-success mb-0">Operação concluída</p>
              <p class="small text-success mb-0">As alterações foram salvas com sucesso.</p>
            </div>
          </div>
          <div class="d-flex align-items-start gap-3 rounded-3 border border-warning-subtle bg-warning-subtle p-3">
            <app-icon name="bell" [size]="20" class="flex-shrink-0 text-warning" />
            <div class="flex-grow-1">
              <p class="small fw-medium text-warning mb-0">Atenção necessária</p>
              <p class="small text-warning mb-0">Revise os dados antes de continuar.</p>
            </div>
          </div>
          <div class="d-flex align-items-start gap-3 rounded-3 border border-danger-subtle bg-danger-subtle p-3">
            <app-icon name="x" [size]="20" class="flex-shrink-0 text-danger" [strokeWidth]="2.5" />
            <div class="flex-grow-1">
              <p class="small fw-medium text-danger mb-0">Erro ao processar</p>
              <p class="small text-danger mb-0">Tente novamente em alguns instantes.</p>
            </div>
          </div>
        </div>
      </app-card>

      <app-card title="Modais" subtitle="Diálogos sobrepostos" icon="grid">
        <div class="d-flex flex-wrap gap-3">
          <button class="btn btn-brand" style="height:2.5rem" (click)="showModal.set(true)">Abrir modal</button>
          <button class="btn btn-danger" style="height:2.5rem" (click)="showDelete.set(true)">Confirmação destrutiva</button>
        </div>
      </app-card>

      <app-card title="Toasts" icon="bell">
        <div class="d-flex flex-wrap gap-3">
          <button class="btn btn-success" (click)="ui.notifySuccess('Tudo certo!')">Sucesso</button>
          <button class="btn btn-danger" (click)="ui.notifyError('Algo deu errado.')">Erro</button>
          <button class="btn btn-warning text-white" (click)="ui.notifyWarning('Verifique os dados.')">Aviso</button>
          <button class="btn btn-info text-white" (click)="ui.notify('Informação.', 'info')">Info</button>
        </div>
      </app-card>

      <app-modal [open]="showModal()" (openChange)="showModal.set($event)" title="Editar perfil" subtitle="Atualize suas informações">
        <p class="small text-body mb-0">Modal de exemplo com botão de fechar, ESC e clique no backdrop.</p>
      </app-modal>

      <app-modal [open]="showDelete()" (openChange)="showDelete.set($event)" title="Excluir item" subtitle="Esta ação não pode ser desfeita" size="sm">
        <p class="small text-body mb-0">Você está prestes a remover este item permanentemente.</p>
      </app-modal>
    </div>
  `,
})
export class ComponentsPageComponent implements OnInit {
  protected ui = inject(UiService);
  protected progress = PROGRESS;
  protected showModal = signal(false);
  protected showDelete = signal(false);

  ngOnInit() {
    this.ui.setPageTitle('Componentes');
  }
}
