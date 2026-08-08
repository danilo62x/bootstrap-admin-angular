import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { ModalComponent } from '@app/components/ui/modal.component';

type FolderId = 'inbox' | 'sent' | 'drafts' | 'starred' | 'trash';

interface Folder {
  id: FolderId;
  label: string;
  icon: string;
  count: number;
}

interface Email {
  id: string;
  folder: FolderId;
  sender: string;
  initials: string;
  email: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  unread: boolean;
  starred: boolean;
  accent: string;
}

const FOLDERS: Folder[] = [
  { id: 'inbox', label: 'Caixa de entrada', icon: 'mail', count: 5 },
  { id: 'sent', label: 'Enviados', icon: 'chevron-right', count: 2 },
  { id: 'drafts', label: 'Rascunhos', icon: 'edit', count: 1 },
  { id: 'starred', label: 'Com estrela', icon: 'star', count: 2 },
  { id: 'trash', label: 'Lixeira', icon: 'trash', count: 0 },
];

const ACCENTS = [
  'bg-brand-subtle text-brand',
  'bg-success-subtle text-success',
  'bg-warning-subtle text-warning',
  'bg-danger-subtle text-danger',
  'bg-info-subtle text-info',
];

const INITIAL_EMAILS: Email[] = [
  {
    id: '1',
    folder: 'inbox',
    sender: 'Marina Costa',
    initials: 'MC',
    email: 'marina.costa@empresa.com',
    subject: 'Proposta comercial atualizada',
    preview: 'Olá! Segue em anexo a versão revisada da proposta com os novos valores...',
    body: 'Olá!\n\nSegue em anexo a versão revisada da proposta comercial com os novos valores discutidos na reunião de ontem. Ajustei as condições de pagamento e incluí o desconto para contrato anual.\n\nPode revisar e me dizer se podemos seguir? Fico no aguardo.\n\nAbraços,\nMarina',
    time: '09:42',
    unread: true,
    starred: true,
    accent: ACCENTS[0],
  },
  {
    id: '2',
    folder: 'inbox',
    sender: 'Equipe Financeiro',
    initials: 'EF',
    email: 'financeiro@empresa.com',
    subject: 'Fatura de maio disponível',
    preview: 'Sua fatura referente ao mês de maio já está disponível para download...',
    body: 'Prezado cliente,\n\nSua fatura referente ao mês de maio já está disponível para download no portal. O vencimento é dia 10/06/2026.\n\nQualquer dúvida estamos à disposição.\n\nAtenciosamente,\nEquipe Financeiro',
    time: '08:15',
    unread: true,
    starred: false,
    accent: ACCENTS[1],
  },
  {
    id: '3',
    folder: 'inbox',
    sender: 'Lucas Pereira',
    initials: 'LP',
    email: 'lucas.p@parceiro.io',
    subject: 'Re: Integração da API',
    preview: 'Perfeito, consegui rodar os testes aqui e tudo passou. Vamos para produção?',
    body: 'Fala!\n\nPerfeito, consegui rodar os testes aqui no ambiente de homologação e tudo passou sem erros. As credenciais novas funcionaram normalmente.\n\nPodemos agendar o deploy para produção ainda esta semana?\n\nValeu,\nLucas',
    time: 'Ontem',
    unread: true,
    starred: false,
    accent: ACCENTS[2],
  },
  {
    id: '4',
    folder: 'inbox',
    sender: 'Aline Souza',
    initials: 'AS',
    email: 'aline.souza@design.co',
    subject: 'Mockups da nova landing page',
    preview: 'Terminei os mockups da home e da página de preços. Dá uma olhada...',
    body: 'Oi!\n\nTerminei os mockups da home e da página de preços. Tentei seguir o novo guia de marca com as cores atualizadas.\n\nDeixei os arquivos no Figma, o link está no canal do projeto. Aguardo seu feedback!\n\nAbraços,\nAline',
    time: 'Ontem',
    unread: false,
    starred: true,
    accent: ACCENTS[3],
  },
  {
    id: '5',
    folder: 'inbox',
    sender: 'Rafael Lima',
    initials: 'RL',
    email: 'rafael@enterprise.com',
    subject: 'Reunião de alinhamento - quinta',
    preview: 'Pessoal, vamos confirmar a reunião de alinhamento para quinta às 14h?',
    body: 'Pessoal,\n\nVamos confirmar a reunião de alinhamento para quinta-feira às 14h? Pauta:\n\n- Roadmap do trimestre\n- Métricas de retenção\n- Próximos contratos\n\nMandem confirmação de presença.\n\nObrigado,\nRafael',
    time: '23 mai',
    unread: false,
    starred: false,
    accent: ACCENTS[4],
  },
  {
    id: '6',
    folder: 'sent',
    sender: 'Você',
    initials: 'EU',
    email: 'voce@empresa.com',
    subject: 'Re: Proposta comercial atualizada',
    preview: 'Recebido, Marina! Vou revisar hoje à tarde e te retorno até amanhã.',
    body: 'Recebido, Marina!\n\nVou revisar hoje à tarde e te retorno até amanhã com qualquer ajuste necessário. À primeira vista parece ótimo.\n\nObrigado,',
    time: '10:05',
    unread: false,
    starred: false,
    accent: ACCENTS[0],
  },
  {
    id: '7',
    folder: 'sent',
    sender: 'Você',
    initials: 'EU',
    email: 'voce@empresa.com',
    subject: 'Relatório semanal',
    preview: 'Segue o relatório semanal com os principais indicadores da equipe.',
    body: 'Time,\n\nSegue o relatório semanal com os principais indicadores. Crescemos 8% em conversões e reduzimos o tempo de resposta do suporte.\n\nDetalhes no anexo.',
    time: '22 mai',
    unread: false,
    starred: false,
    accent: ACCENTS[1],
  },
  {
    id: '8',
    folder: 'drafts',
    sender: 'Rascunho',
    initials: 'RA',
    email: 'voce@empresa.com',
    subject: 'Ideias para o próximo evento',
    preview: 'Algumas ideias iniciais para o evento de lançamento do produto...',
    body: 'Algumas ideias iniciais para o evento de lançamento do produto:\n\n- Local: auditório principal\n- Formato híbrido (presencial + online)\n- Convidar parceiros estratégicos\n\n(rascunho não finalizado)',
    time: '20 mai',
    unread: false,
    starred: false,
    accent: ACCENTS[2],
  },
];

@Component({
  selector: 'app-inbox',
  standalone: true,
  imports: [IconComponent, ModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .ib-search-icon { left: .75rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
      .ib-search { padding-left: 2.25rem; background: var(--tx-border-subtle); height: 2.25rem; }
      .ib-folder { background: transparent; border: 0; transition: all .15s; }
      .ib-folder.active { background: var(--color-brand-50); color: var(--color-brand-700) !important; }
      .ib-folder:not(.active):hover { background: var(--tx-border-subtle); }
      .ib-item { background: transparent; border: 0; transition: background-color .15s; }
      .ib-item:hover { background: var(--tx-border-subtle); }
      .ib-item.active { background: var(--color-brand-25); }
      .ib-list { max-height: 640px; }
      .ib-list > li + li { border-top: 1px solid var(--tx-border); }
      .icon-act { background: transparent; border: 0; color: var(--tx-text-muted); }
      .icon-act:hover { background: var(--tx-border-subtle); }
      .star-filled { fill: currentColor; }
      .rot-180 { transform: rotate(180deg); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div class="d-flex flex-column gap-3 flex-sm-row align-items-sm-end justify-content-sm-between">
        <div>
          <h1 class="text-title-sm fw-bold text-heading">Caixa de entrada</h1>
          <p class="mt-1 small text-muted-tx mb-0">Gerencie suas mensagens em um só lugar.</p>
        </div>
        <button (click)="composeOpen.set(true)" class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">
          <app-icon name="plus" [size]="16" /> Escrever
        </button>
      </div>

      <div class="row g-4">
        <!-- Folders -->
        <aside class="col-12 col-lg-3 col-xl-2">
          <div class="surface-card rounded-4 border border-themed p-2 shadow-theme-sm">
            <nav class="d-flex flex-column gap-1">
              @for (f of folders; track f.id) {
                <button (click)="changeFolder(f.id)" class="ib-folder d-flex w-100 align-items-center justify-content-between gap-2 rounded-3 px-3 py-2 small fw-medium" [class]="activeFolder() === f.id ? 'active' : 'text-body'">
                  <span class="d-flex align-items-center gap-2">
                    <app-icon [name]="f.icon" [size]="18" />
                    {{ f.label }}
                  </span>
                  @if (folderCounts()[f.id] > 0) {
                    <span class="rounded-pill px-2 py-1 small fw-semibold" [class]="activeFolder() === f.id ? 'bg-brand text-white' : 'bg-secondary-subtle text-muted-tx'">
                      {{ folderCounts()[f.id] }}
                    </span>
                  }
                </button>
              }
            </nav>
          </div>
        </aside>

        <!-- List -->
        <section class="col-12 col-lg-4" [class.d-none]="selected()" [class.d-lg-block]="selected()">
          <div class="surface-card rounded-4 border border-themed shadow-theme-sm">
            <div class="border-bottom border-themed p-2">
              <div class="position-relative">
                <span class="ib-search-icon position-absolute text-muted-tx">
                  <app-icon name="search" [size]="16" />
                </span>
                <input [value]="search()" (input)="search.set($any($event.target).value)" placeholder="Buscar e-mails..." class="ib-search form-control border-themed text-body focus-ring" />
              </div>
            </div>
            <ul class="ib-list list-unstyled mb-0 overflow-y-auto">
              @for (e of list(); track e.id) {
                <li>
                  <button (click)="openEmail(e.id)" class="ib-item d-flex w-100 gap-3 px-3 py-3 text-start" [class.active]="selectedId() === e.id">
                    <span class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle small fw-semibold" style="height:2.5rem;width:2.5rem" [class]="e.accent">
                      {{ e.initials }}
                    </span>
                    <div class="min-w-0 flex-grow-1">
                      <div class="d-flex align-items-center justify-content-between gap-2">
                        <span class="text-truncate small" [class]="e.unread ? 'fw-semibold text-heading' : 'text-body'">{{ e.sender }}</span>
                        <span class="flex-shrink-0 small text-muted-tx">{{ e.time }}</span>
                      </div>
                      <p class="text-truncate small mb-0" [class]="e.unread ? 'fw-medium text-heading' : 'text-muted-tx'">{{ e.subject }}</p>
                      <p class="text-truncate small text-muted-tx mb-0">{{ e.preview }}</p>
                    </div>
                    <div class="d-flex flex-shrink-0 flex-column align-items-center gap-2">
                      @if (e.unread) {
                        <span class="mt-1 rounded-circle bg-brand" style="height:.5rem;width:.5rem"></span>
                      }
                      <span role="button" tabindex="0" (click)="$event.stopPropagation(); toggleStar(e.id)" class="mt-auto" [class]="e.starred ? 'text-warning' : 'text-muted-tx'">
                        <app-icon name="star" [size]="16" [class]="e.starred ? 'star-filled' : ''" />
                      </span>
                    </div>
                  </button>
                </li>
              }
              @if (list().length === 0) {
                <li class="px-3 py-5 text-center small text-muted-tx">Nenhuma mensagem nesta pasta.</li>
              }
            </ul>
          </div>
        </section>

        <!-- Reading pane -->
        <section class="col-12 col-lg-5 col-xl-6" [class.d-none]="!selected()" [class.d-lg-block]="!selected()">
          <div class="surface-card rounded-4 border border-themed shadow-theme-sm h-100">
          @if (selected(); as sel) {
            <div class="d-flex h-100 flex-column">
              <header class="d-flex align-items-start justify-content-between gap-3 border-bottom border-themed p-4">
                <div class="d-flex align-items-start gap-3">
                  <button (click)="selectedId.set(null)" class="icon-act rounded-2 p-1 d-lg-none" aria-label="Voltar">
                    <app-icon name="chevron-right" [size]="18" class="rot-180" />
                  </button>
                  <span class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle small fw-semibold" style="height:2.75rem;width:2.75rem" [class]="sel.accent">
                    {{ sel.initials }}
                  </span>
                  <div>
                    <h2 class="fs-6 fw-semibold text-heading mb-0">{{ sel.subject }}</h2>
                    <p class="mt-1 small text-body mb-0">{{ sel.sender }}</p>
                    <p class="small text-muted-tx mb-0">{{ sel.email }}</p>
                  </div>
                </div>
                <div class="d-flex align-items-center gap-1">
                  <button (click)="toggleStar(sel.id)" class="icon-act rounded-2 p-1" [class]="sel.starred ? 'text-warning' : ''" aria-label="Favoritar">
                    <app-icon name="star" [size]="18" [class]="sel.starred ? 'star-filled' : ''" />
                  </button>
                  <button (click)="ui.notifySuccess('Mensagem arquivada')" class="icon-act rounded-2 p-1" aria-label="Baixar">
                    <app-icon name="download" [size]="18" />
                  </button>
                  <button (click)="trash(sel.id)" class="icon-act rounded-2 p-1" aria-label="Excluir">
                    <app-icon name="trash" [size]="18" />
                  </button>
                </div>
              </header>
              <div class="flex-grow-1 p-4 small text-body" style="white-space:pre-line">
                {{ sel.body }}
              </div>
              <footer class="border-top border-themed p-4">
                <button (click)="composeOpen.set(true)" class="btn btn-outline-secondary d-inline-flex align-items-center gap-2" style="height:2.5rem">
                  <app-icon name="mail" [size]="16" /> Responder
                </button>
              </footer>
            </div>
          } @else {
            <div class="d-flex h-100 flex-column align-items-center justify-content-center gap-3 p-5 text-center" style="min-height:400px">
              <span class="d-flex align-items-center justify-content-center rounded-4 bg-brand-subtle text-brand" style="height:3.5rem;width:3.5rem">
                <app-icon name="mail" [size]="26" />
              </span>
              <p class="small fw-medium text-heading mb-0">Selecione uma mensagem</p>
              <p class="small text-muted-tx mb-0">Escolha um e-mail na lista para visualizar o conteúdo.</p>
            </div>
          }
          </div>
        </section>
      </div>

      <app-modal [open]="composeOpen()" (closed)="composeOpen.set(false)" title="Nova mensagem" subtitle="Escreva e envie um e-mail" size="lg">
        <form class="d-flex flex-column gap-3" (submit)="sendCompose($event)">
          <div>
            <label class="mb-1 d-block small fw-medium text-muted-tx">Para</label>
            <input type="email" required placeholder="destinatario@email.com" class="form-control border-themed text-body focus-ring" style="background:var(--tx-border-subtle)" />
          </div>
          <div>
            <label class="mb-1 d-block small fw-medium text-muted-tx">Assunto</label>
            <input required placeholder="Assunto da mensagem" class="form-control border-themed text-body focus-ring" style="background:var(--tx-border-subtle)" />
          </div>
          <div>
            <label class="mb-1 d-block small fw-medium text-muted-tx">Mensagem</label>
            <textarea rows="6" placeholder="Escreva sua mensagem..." class="form-control border-themed text-body focus-ring" style="background:var(--tx-border-subtle)"></textarea>
          </div>
          <div class="d-flex justify-content-end gap-2">
            <button type="submit" class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">
              <app-icon name="mail" [size]="16" /> Enviar
            </button>
          </div>
        </form>
      </app-modal>
    </div>
  `,
})
export class InboxPageComponent {
  protected ui = inject(UiService);

  protected folders = FOLDERS;
  protected emails = signal<Email[]>(INITIAL_EMAILS);
  protected activeFolder = signal<FolderId>('inbox');
  protected selectedId = signal<string | null>('1');
  protected search = signal('');
  protected composeOpen = signal(false);

  protected folderCounts = computed(() => {
    const counts: Record<FolderId, number> = { inbox: 0, sent: 0, drafts: 0, starred: 0, trash: 0 };
    for (const e of this.emails()) {
      if (e.folder === 'inbox' && e.unread) counts.inbox++;
      if (e.folder === 'sent') counts.sent++;
      if (e.folder === 'drafts') counts.drafts++;
      if (e.starred) counts.starred++;
      if (e.folder === 'trash') counts.trash++;
    }
    return counts;
  });

  protected list = computed(() => {
    const folder = this.activeFolder();
    const q = this.search().toLowerCase();
    return this.emails().filter((e) => {
      const inFolder = folder === 'starred' ? e.starred : e.folder === folder;
      if (!inFolder) return false;
      if (q) {
        return (
          e.sender.toLowerCase().includes(q) ||
          e.subject.toLowerCase().includes(q) ||
          e.preview.toLowerCase().includes(q)
        );
      }
      return true;
    });
  });

  protected selected = computed(() => this.emails().find((e) => e.id === this.selectedId()) ?? null);

  constructor() {
    this.ui.setPageTitle('Caixa de entrada');
  }

  openEmail(id: string) {
    this.selectedId.set(id);
    this.emails.update((prev) => prev.map((e) => (e.id === id ? { ...e, unread: false } : e)));
  }

  toggleStar(id: string) {
    this.emails.update((prev) => prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e)));
  }

  changeFolder(id: FolderId) {
    this.activeFolder.set(id);
    this.selectedId.set(null);
  }

  trash(id: string) {
    this.emails.update((prev) => prev.map((e) => (e.id === id ? { ...e, folder: 'trash' as FolderId } : e)));
    this.selectedId.set(null);
    this.ui.notifySuccess('Mensagem movida para a lixeira');
  }

  sendCompose(e: Event) {
    e.preventDefault();
    this.composeOpen.set(false);
    this.ui.notifySuccess('Mensagem enviada com sucesso');
  }
}
