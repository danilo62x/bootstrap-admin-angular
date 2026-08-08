import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { ModalComponent } from '@app/components/ui/modal.component';
import { FileDropzoneComponent } from '@app/components/ui/file-dropzone.component';

interface FolderItem {
  id: string;
  name: string;
  items: number;
  modified: string;
}

type FileKind = 'document' | 'image' | 'archive' | 'sheet';

interface FileItem {
  id: string;
  name: string;
  kind: FileKind;
  size: string;
  modified: string;
}

interface MenuAction {
  label: string;
  icon: string;
  danger?: boolean;
}

const FOLDERS: FolderItem[] = [
  { id: 'f1', name: 'Documentos', items: 24, modified: '24/05/2026' },
  { id: 'f2', name: 'Imagens', items: 132, modified: '22/05/2026' },
  { id: 'f3', name: 'Projetos', items: 9, modified: '20/05/2026' },
  { id: 'f4', name: 'Backups', items: 5, modified: '12/05/2026' },
];

const FILES: FileItem[] = [
  { id: 'a1', name: 'Proposta-comercial.pdf', kind: 'document', size: '2,4 MB', modified: 'Hoje, 09:42' },
  { id: 'a2', name: 'Relatorio-maio.xlsx', kind: 'sheet', size: '845 KB', modified: 'Ontem, 18:11' },
  { id: 'a3', name: 'Banner-home.png', kind: 'image', size: '1,1 MB', modified: 'Ontem, 14:25' },
  { id: 'a4', name: 'Apresentacao.pdf', kind: 'document', size: '5,8 MB', modified: '23/05/2026' },
  { id: 'a5', name: 'Logo-vetor.svg', kind: 'image', size: '64 KB', modified: '22/05/2026' },
  { id: 'a6', name: 'Codigo-fonte.zip', kind: 'archive', size: '18,2 MB', modified: '20/05/2026' },
];

const KIND_STYLE: Record<FileKind, { icon: string; cls: string }> = {
  document: { icon: 'forms', cls: 'bg-brand-subtle text-brand' },
  image: { icon: 'eye', cls: 'bg-success-subtle text-success' },
  archive: { icon: 'package', cls: 'bg-warning-subtle text-warning' },
  sheet: { icon: 'tables', cls: 'bg-info-subtle text-info' },
};

const MENU_ACTIONS: MenuAction[] = [
  { label: 'Abrir', icon: 'eye' },
  { label: 'Renomear', icon: 'edit' },
  { label: 'Baixar', icon: 'download' },
  { label: 'Excluir', icon: 'trash', danger: true },
];

@Component({
  selector: 'app-file-manager',
  standalone: true,
  imports: [NgTemplateOutlet, IconComponent, ModalComponent, FileDropzoneComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .fm-card { transition: border-color .15s; }
      .fm-card:hover { border-color: var(--color-brand-300) !important; }
      .vt-btn { background: transparent; border: 0; }
      .icon-act { background: transparent; border: 0; color: var(--tx-text-muted); }
      .icon-act:hover { background: var(--tx-border-subtle); }
      .stg-track { height: .75rem; background: var(--tx-border-subtle); }
      .menu-item:hover { background: var(--tx-border-subtle); }
      .crumb-btn { background: transparent; border: 0; }
      .crumb-btn:hover { color: var(--color-brand-500) !important; }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <!-- Toolbar -->
      <div class="d-flex flex-column gap-3 flex-lg-row align-items-lg-center justify-content-lg-between">
        <div class="d-flex align-items-center gap-2 small">
          <button class="crumb-btn fw-medium text-body">Início</button>
          <app-icon name="chevron-right" [size]="14" class="text-muted-tx" />
          <span class="fw-semibold text-heading">Meus arquivos</span>
        </div>
        <div class="d-flex align-items-center gap-2">
          <div class="d-inline-flex rounded-3 border border-themed p-1">
            <button (click)="view.set('grid')" class="vt-btn d-flex align-items-center justify-content-center rounded-2" style="height:2rem;width:2rem" [class]="view() === 'grid' ? 'bg-brand text-white' : 'text-muted-tx'" aria-label="Visualização em grade">
              <app-icon name="grid" [size]="16" />
            </button>
            <button (click)="view.set('list')" class="vt-btn d-flex align-items-center justify-content-center rounded-2" style="height:2rem;width:2rem" [class]="view() === 'list' ? 'bg-brand text-white' : 'text-muted-tx'" aria-label="Visualização em lista">
              <app-icon name="tables" [size]="16" />
            </button>
          </div>
          <button (click)="uploadOpen.set(true)" class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">
            <app-icon name="plus" [size]="16" /> Enviar arquivo
          </button>
        </div>
      </div>

      <!-- Storage usage -->
      <div class="surface-card rounded-4 border border-themed p-4 shadow-theme-sm">
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center gap-3">
            <span class="d-flex align-items-center justify-content-center rounded-3 bg-brand-subtle text-brand" style="height:2.5rem;width:2.5rem">
              <app-icon name="package" [size]="20" />
            </span>
            <div>
              <p class="small fw-semibold text-heading mb-0">Armazenamento</p>
              <p class="small text-muted-tx mb-0">{{ usedGb }} GB de {{ totalGb }} GB utilizados</p>
            </div>
          </div>
          <span class="small fw-semibold text-heading">{{ usedPct }}%</span>
        </div>
        <div class="stg-track mt-3 overflow-hidden rounded-pill">
          <div class="h-100 rounded-pill" style="transition:width .3s" [class]="usedPct > 80 ? 'bg-danger' : 'bg-brand'" [style.width.%]="usedPct"></div>
        </div>
      </div>

      <!-- Folders -->
      <div>
        <h2 class="mb-3 small fw-semibold text-heading">Pastas</h2>
        <div class="row g-4">
          @for (f of folders; track f.id) {
            <div class="col-12 col-sm-6 col-xl-3">
              <div class="fm-card surface-card position-relative d-flex align-items-center gap-3 rounded-4 border border-themed p-3 shadow-theme-sm h-100">
                <span class="d-flex align-items-center justify-content-center rounded-3 bg-warning-subtle text-warning" style="height:2.75rem;width:2.75rem">
                  <app-icon name="grid" [size]="22" />
                </span>
                <div class="min-w-0 flex-grow-1">
                  <p class="text-truncate small fw-medium text-heading mb-0">{{ f.name }}</p>
                  <p class="small text-muted-tx mb-0">{{ f.items }} itens · {{ f.modified }}</p>
                </div>
                <div class="position-relative">
                  <button (click)="toggleMenu(f.id)" class="icon-act rounded-2 p-1" aria-label="Opções">
                    <app-icon name="dots-vertical" [size]="16" />
                  </button>
                  @if (openMenu() === f.id) {
                    <ng-container [ngTemplateOutlet]="itemMenu" />
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Files -->
      <div>
        <h2 class="mb-3 small fw-semibold text-heading">Arquivos</h2>
        @if (view() === 'grid') {
          <div class="row g-4">
            @for (file of files; track file.id) {
              <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
                <div class="fm-card surface-card position-relative d-flex flex-column gap-3 rounded-4 border border-themed p-3 shadow-theme-sm h-100">
                  <div class="d-flex align-items-start justify-content-between">
                    <span class="d-flex align-items-center justify-content-center rounded-3" style="height:2.75rem;width:2.75rem" [class]="kindStyle[file.kind].cls">
                      <app-icon [name]="kindStyle[file.kind].icon" [size]="22" />
                    </span>
                    <div class="position-relative">
                      <button (click)="toggleMenu(file.id)" class="icon-act rounded-2 p-1" aria-label="Opções">
                        <app-icon name="dots-vertical" [size]="16" />
                      </button>
                      @if (openMenu() === file.id) {
                        <ng-container [ngTemplateOutlet]="itemMenu" />
                      }
                    </div>
                  </div>
                  <div class="min-w-0">
                    <p class="text-truncate small fw-medium text-heading mb-0">{{ file.name }}</p>
                    <p class="mt-1 small text-muted-tx mb-0">{{ file.size }} · {{ file.modified }}</p>
                  </div>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="surface-card overflow-hidden rounded-4 border border-themed shadow-theme-sm">
            <table class="table align-middle small mb-0 text-body">
              <thead class="border-bottom border-themed text-uppercase text-muted-tx">
                <tr>
                  <th class="px-4 py-3 fw-medium">Nome</th>
                  <th class="px-4 py-3 fw-medium">Tamanho</th>
                  <th class="px-4 py-3 fw-medium">Modificado</th>
                  <th class="px-4 py-3 text-end fw-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                @for (file of files; track file.id) {
                  <tr class="text-body border-bottom border-themed">
                    <td class="px-4 py-3">
                      <div class="d-flex align-items-center gap-3">
                        <span class="d-flex align-items-center justify-content-center rounded-3" style="height:2.25rem;width:2.25rem" [class]="kindStyle[file.kind].cls">
                          <app-icon [name]="kindStyle[file.kind].icon" [size]="18" />
                        </span>
                        <span class="fw-medium text-heading">{{ file.name }}</span>
                      </div>
                    </td>
                    <td class="px-4 py-3 text-muted-tx">{{ file.size }}</td>
                    <td class="px-4 py-3 text-muted-tx">{{ file.modified }}</td>
                    <td class="px-4 py-3">
                      <div class="position-relative d-flex justify-content-end">
                        <button (click)="toggleMenu(file.id)" class="icon-act rounded-2 p-1" aria-label="Opções">
                          <app-icon name="dots-vertical" [size]="16" />
                        </button>
                        @if (openMenu() === file.id) {
                          <ng-container [ngTemplateOutlet]="itemMenu" />
                        }
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>

      <app-modal [open]="uploadOpen()" (closed)="uploadOpen.set(false)" title="Enviar arquivos" subtitle="Arraste e solte ou selecione do seu dispositivo" size="lg">
        <app-file-dropzone [maxFiles]="8" (filesChange)="onFiles()" />
        <div modal-footer class="d-flex justify-content-end gap-2 border-top border-themed px-4 py-3">
          <button (click)="uploadOpen.set(false)" class="btn btn-outline-secondary" style="height:2.5rem">Cancelar</button>
          <button (click)="finishUpload()" class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">
            <app-icon name="download" [size]="16" /> Concluir
          </button>
        </div>
      </app-modal>
    </div>

    <!-- Item menu (shared) -->
    <ng-template #itemMenu>
      <div class="position-fixed top-0 start-0 w-100 h-100" style="z-index:10" (click)="openMenu.set(null)"></div>
      <div class="surface-card position-absolute end-0 top-100 mt-1 overflow-hidden rounded-3 border border-themed py-1 shadow-theme-lg" style="z-index:20;width:10rem">
        @for (a of menuActions; track a.label) {
          <button (click)="runAction(a.label)" class="menu-item d-flex w-100 align-items-center gap-2 px-3 py-2 text-start small bg-transparent border-0" [class]="a.danger ? 'text-danger' : 'text-body'">
            <app-icon [name]="a.icon" [size]="15" /> {{ a.label }}
          </button>
        }
      </div>
    </ng-template>
  `,
})
export class FileManagerPageComponent {
  private ui = inject(UiService);

  protected folders = FOLDERS;
  protected files = FILES;
  protected kindStyle = KIND_STYLE;
  protected menuActions = MENU_ACTIONS;

  protected view = signal<'grid' | 'list'>('grid');
  protected uploadOpen = signal(false);
  protected openMenu = signal<string | null>(null);

  protected usedGb = 64.5;
  protected totalGb = 100;
  protected usedPct = Math.round((this.usedGb / this.totalGb) * 100);

  constructor() {
    this.ui.setPageTitle('Arquivos');
  }

  toggleMenu(id: string) {
    this.openMenu.update((cur) => (cur === id ? null : id));
  }

  runAction(label: string) {
    this.openMenu.set(null);
    this.ui.notifySuccess(`${label} executado`);
  }

  onFiles() {}

  finishUpload() {
    this.uploadOpen.set(false);
    this.ui.notifySuccess('Arquivos enviados com sucesso');
  }
}
