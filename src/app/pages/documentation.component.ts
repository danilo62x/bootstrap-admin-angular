import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface Section {
  id: string;
  label: string;
  icon: string;
}

const SECTIONS: Section[] = [
  { id: 'introducao', label: 'Introdução', icon: 'info' },
  { id: 'instalacao', label: 'Instalação', icon: 'download' },
  { id: 'configuracao', label: 'Configuração', icon: 'settings' },
  { id: 'componentes', label: 'Componentes', icon: 'grid' },
  { id: 'api', label: 'API', icon: 'globe' },
  { id: 'faq', label: 'FAQ', icon: 'help' },
];

interface Faq {
  q: string;
  a: string;
}

const FAQS: Faq[] = [
  { q: 'Posso usar o template em projetos comerciais?', a: 'Sim. A licença permite uso em projetos comerciais ilimitados após a compra.' },
  { q: 'O template suporta modo escuro?', a: 'Sim, todo o template foi construído com suporte nativo a modo claro e escuro via classes dark:.' },
  { q: 'Como reporto um bug?', a: 'Abra uma issue no repositório do GitHub com passos para reproduzir o problema.' },
];

const INSTALL_CODE = `# Clonar o projeto
git clone https://github.com/acme/admin-template.git
cd admin-template

# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev`;

const ENV_CODE = `VITE_API_URL=https://api.acme.com.br
VITE_APP_NAME="Admin Template"
VITE_ENABLE_ANALYTICS=true`;

const STATS_CODE = `import StatsCard from '@/components/ui/StatsCard'

<StatsCard
  title="Receita"
  value="R$ 89.450"
  icon="dollar"
  accent="brand"
  trend="up"
  trendValue="11,01%"
/>`;

const CURL_CODE = `curl https://api.acme.com.br/v1/users \\
  -H "Authorization: Bearer SEU_TOKEN" \\
  -H "Content-Type: application/json"`;

@Component({
  selector: 'app-documentation',
  standalone: true,
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .doc-aside { }
      @media (min-width: 992px) { .doc-aside { position: sticky; top: 6rem; align-self: flex-start; } }
      .doc-search-icon { left: .75rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
      .doc-search { padding-left: 2.25rem; background: var(--tx-border-subtle); height: 2.25rem; }
      .toc-link { transition: all .15s; text-decoration: none; }
      .toc-link.active { background: var(--color-brand-50); color: var(--color-brand-700) !important; }
      .toc-link:not(.active):hover { background: var(--tx-border-subtle); }
      .doc-h2 { scroll-margin-top: 6rem; }
      .code-block { background: #101828; }
      .code-copy { background: rgba(255,255,255,.1); opacity: 0; transition: all .15s; }
      .code-block:hover .code-copy { opacity: 1; }
      .code-copy:hover { background: rgba(255,255,255,.2); }
      code.inline-code { background: var(--tx-border-subtle); border-radius: .25rem; padding: .125rem .375rem; font-size: .75rem; color: var(--color-brand-600); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Documentação</h1>
        <p class="mt-1 small text-muted-tx mb-0">Guia completo de uso do template e da API.</p>
      </div>

      <div class="row g-4">
        <!-- Sidebar TOC -->
        <aside class="col-12 col-lg-3 doc-aside">
          <div class="surface-card rounded-4 border border-themed p-3 shadow-theme-sm">
            <div class="position-relative mb-3">
              <span class="doc-search-icon position-absolute text-muted-tx">
                <app-icon name="search" [size]="16" />
              </span>
              <input [ngModel]="search()" (ngModelChange)="search.set($event)" placeholder="Buscar na documentação..." class="doc-search form-control border-themed text-body focus-ring" />
            </div>
            <p class="px-2 pb-2 small fw-semibold text-uppercase text-muted-tx">Nesta página</p>
            <nav class="d-flex flex-column gap-1">
              @for (s of filteredSections(); track s.id) {
                <a [href]="'#' + s.id" (click)="active.set(s.id)" class="toc-link d-flex align-items-center gap-3 rounded-3 px-3 py-2 small fw-medium" [class]="active() === s.id ? 'active' : 'text-body'">
                  <app-icon [name]="s.icon" [size]="16" />
                  {{ s.label }}
                </a>
              }
              @if (filteredSections().length === 0) {
                <p class="px-3 py-2 small text-muted-tx mb-0">Nenhuma seção encontrada.</p>
              }
            </nav>
          </div>
        </aside>

        <!-- Main content -->
        <article class="col-12 col-lg-9">
          <div class="surface-card rounded-4 border border-themed p-4 shadow-theme-sm">
          <div class="d-flex flex-column gap-5">
            <!-- Introdução -->
            <section class="d-flex flex-column gap-3">
              <h2 id="introducao" class="doc-h2 border-bottom border-themed pb-2 fs-4 fw-bold text-heading">Introdução</h2>
              <p class="small text-body mb-0">
                Bem-vindo à documentação do <strong class="text-heading">Admin Template</strong>. Este guia
                cobre desde a instalação até o uso avançado dos componentes e da API. O template é construído com
                Angular 19, Bootstrap 5.3 e TypeScript, priorizando performance e suporte completo a modo escuro.
              </p>
              <div class="rounded-3 border border-brand-subtle bg-brand-subtle p-3">
                <div class="d-flex align-items-start gap-3">
                  <span class="mt-1 text-brand"><app-icon name="info" [size]="18" /></span>
                  <div>
                    <p class="small fw-semibold text-brand mb-0">Dica</p>
                    <p class="mt-1 small text-brand mb-0">
                      Recomendamos usar Node.js 20 ou superior para garantir compatibilidade total com o Angular CLI.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Instalação -->
            <section class="d-flex flex-column gap-3">
              <h2 id="instalacao" class="doc-h2 border-bottom border-themed pb-2 fs-4 fw-bold text-heading">Instalação</h2>
              <p class="small text-body mb-0">Clone o repositório e instale as dependências usando seu gerenciador de pacotes preferido:</p>
              <div class="code-block position-relative my-2 overflow-hidden rounded-3">
                <button type="button" (click)="ui.notifySuccess('Código copiado!')" class="code-copy position-absolute d-inline-flex align-items-center gap-1 rounded-2 px-2 py-1 small fw-medium text-light border-0" style="right:.75rem;top:.75rem">
                  <app-icon name="copy" [size]="13" /> Copiar
                </button>
                <pre class="overflow-x-auto p-3 small text-light mb-0"><code>{{ installCode }}</code></pre>
              </div>
              <p class="small text-body mb-0">
                A aplicação ficará disponível em <code class="inline-code">http://localhost:4200</code>.
              </p>
            </section>

            <!-- Configuração -->
            <section class="d-flex flex-column gap-3">
              <h2 id="configuracao" class="doc-h2 border-bottom border-themed pb-2 fs-4 fw-bold text-heading">Configuração</h2>
              <p class="small text-body mb-0">
                As variáveis de ambiente são definidas em um arquivo <code class="inline-code">.env</code> na raiz do projeto:
              </p>
              <div class="code-block position-relative my-2 overflow-hidden rounded-3">
                <button type="button" (click)="ui.notifySuccess('Código copiado!')" class="code-copy position-absolute d-inline-flex align-items-center gap-1 rounded-2 px-2 py-1 small fw-medium text-light border-0" style="right:.75rem;top:.75rem">
                  <app-icon name="copy" [size]="13" /> Copiar
                </button>
                <pre class="overflow-x-auto p-3 small text-light mb-0"><code>{{ envCode }}</code></pre>
              </div>
              <div class="rounded-3 border border-warning-subtle bg-warning-subtle p-3">
                <div class="d-flex align-items-start gap-3">
                  <span class="mt-1 text-warning"><app-icon name="info" [size]="18" /></span>
                  <div>
                    <p class="small fw-semibold text-warning mb-0">Atenção</p>
                    <p class="mt-1 small text-warning mb-0">
                      Nunca faça commit do arquivo <code class="font-monospace">.env</code> em repositórios públicos.
                      Adicione-o ao <code class="font-monospace">.gitignore</code>.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Componentes -->
            <section class="d-flex flex-column gap-3">
              <h2 id="componentes" class="doc-h2 border-bottom border-themed pb-2 fs-4 fw-bold text-heading">Componentes</h2>
              <p class="small text-body mb-0">O template inclui um conjunto de componentes reutilizáveis. A tabela abaixo resume os principais:</p>
              <div class="table-responsive">
                <table class="table align-middle small mb-0 text-body">
                  <thead class="border-bottom border-themed text-uppercase text-muted-tx">
                    <tr>
                      <th class="py-3 pe-4 fw-medium">Componente</th>
                      <th class="py-3 pe-4 fw-medium">Descrição</th>
                      <th class="py-3 pe-4 fw-medium">Props</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="text-body border-bottom border-themed">
                      <td class="py-3 pe-4 font-monospace small text-brand">CardComponent</td>
                      <td class="py-3 pe-4">Container de seção com cabeçalho e rodapé.</td>
                      <td class="py-3 pe-4 text-muted-tx">title, icon, footer</td>
                    </tr>
                    <tr class="text-body border-bottom border-themed">
                      <td class="py-3 pe-4 font-monospace small text-brand">StatsCard</td>
                      <td class="py-3 pe-4">Cartão de métrica com tendência.</td>
                      <td class="py-3 pe-4 text-muted-tx">value, accent, trend</td>
                    </tr>
                    <tr class="text-body border-bottom border-themed">
                      <td class="py-3 pe-4 font-monospace small text-brand">DataTable</td>
                      <td class="py-3 pe-4">Tabela com ordenação e paginação.</td>
                      <td class="py-3 pe-4 text-muted-tx">columns, data</td>
                    </tr>
                    <tr class="text-body border-bottom border-themed">
                      <td class="py-3 pe-4 font-monospace small text-brand">IconBase</td>
                      <td class="py-3 pe-4">Renderiza ícones SVG por nome.</td>
                      <td class="py-3 pe-4 text-muted-tx">name, size</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="small text-body mb-0">Exemplo de uso do <code class="inline-code">StatsCard</code>:</p>
              <div class="code-block position-relative my-2 overflow-hidden rounded-3">
                <button type="button" (click)="ui.notifySuccess('Código copiado!')" class="code-copy position-absolute d-inline-flex align-items-center gap-1 rounded-2 px-2 py-1 small fw-medium text-light border-0" style="right:.75rem;top:.75rem">
                  <app-icon name="copy" [size]="13" /> Copiar
                </button>
                <pre class="overflow-x-auto p-3 small text-light mb-0"><code>{{ statsCode }}</code></pre>
              </div>
            </section>

            <!-- API -->
            <section class="d-flex flex-column gap-3">
              <h2 id="api" class="doc-h2 border-bottom border-themed pb-2 fs-4 fw-bold text-heading">API</h2>
              <p class="small text-body mb-0">
                A API REST utiliza autenticação via token Bearer. Inclua o cabeçalho
                <code class="inline-code">Authorization</code> em todas as requisições autenticadas:
              </p>
              <div class="code-block position-relative my-2 overflow-hidden rounded-3">
                <button type="button" (click)="ui.notifySuccess('Código copiado!')" class="code-copy position-absolute d-inline-flex align-items-center gap-1 rounded-2 px-2 py-1 small fw-medium text-light border-0" style="right:.75rem;top:.75rem">
                  <app-icon name="copy" [size]="13" /> Copiar
                </button>
                <pre class="overflow-x-auto p-3 small text-light mb-0"><code>{{ curlCode }}</code></pre>
              </div>
              <div class="table-responsive">
                <table class="table align-middle small mb-0 text-body">
                  <thead class="border-bottom border-themed text-uppercase text-muted-tx">
                    <tr>
                      <th class="py-3 pe-4 fw-medium">Método</th>
                      <th class="py-3 pe-4 fw-medium">Endpoint</th>
                      <th class="py-3 pe-4 fw-medium">Descrição</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="text-body border-bottom border-themed">
                      <td class="py-3 pe-4"><span class="rounded-2 bg-success-subtle px-2 py-1 font-monospace small fw-semibold text-success">GET</span></td>
                      <td class="py-3 pe-4 font-monospace small text-body">/v1/users</td>
                      <td class="py-3 pe-4 text-muted-tx">Lista todos os usuários.</td>
                    </tr>
                    <tr class="text-body border-bottom border-themed">
                      <td class="py-3 pe-4"><span class="rounded-2 bg-brand-subtle px-2 py-1 font-monospace small fw-semibold text-brand">POST</span></td>
                      <td class="py-3 pe-4 font-monospace small text-body">/v1/users</td>
                      <td class="py-3 pe-4 text-muted-tx">Cria um novo usuário.</td>
                    </tr>
                    <tr class="text-body border-bottom border-themed">
                      <td class="py-3 pe-4"><span class="rounded-2 bg-danger-subtle px-2 py-1 font-monospace small fw-semibold text-danger">DELETE</span></td>
                      <td class="py-3 pe-4 font-monospace small text-body">/v1/users/:id</td>
                      <td class="py-3 pe-4 text-muted-tx">Remove um usuário.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <!-- FAQ -->
            <section class="d-flex flex-column gap-3">
              <h2 id="faq" class="doc-h2 border-bottom border-themed pb-2 fs-4 fw-bold text-heading">FAQ</h2>
              <div class="d-flex flex-column gap-3">
                @for (item of faqs; track item.q) {
                  <div class="rounded-3 border border-themed p-3">
                    <p class="d-flex align-items-center gap-2 small fw-semibold text-heading mb-0">
                      <app-icon name="help" [size]="16" class="text-brand" />
                      {{ item.q }}
                    </p>
                    <p class="mt-2 ps-4 small text-body mb-0">{{ item.a }}</p>
                  </div>
                }
              </div>
            </section>
          </div>
          </div>
        </article>
      </div>
    </div>
  `,
})
export class DocumentationPageComponent {
  protected ui = inject(UiService);

  protected search = signal('');
  protected active = signal('introducao');
  protected faqs = FAQS;

  protected installCode = INSTALL_CODE;
  protected envCode = ENV_CODE;
  protected statsCode = STATS_CODE;
  protected curlCode = CURL_CODE;

  protected filteredSections = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.filter((s) => s.label.toLowerCase().includes(q));
  });

  constructor() {
    this.ui.setPageTitle('Documentação');
  }
}
