import { AfterViewInit, ChangeDetectionStrategy, Component, TemplateRef, inject, signal, viewChild } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { TabsComponent, TabItem } from '@app/components/ui/tabs.component';
import { AccordionComponent, AccordionItem } from '@app/components/ui/accordion.component';
import { TooltipComponent } from '@app/components/ui/tooltip.component';
import { StepsComponent, Step } from '@app/components/ui/steps.component';
import { RateComponent } from '@app/components/ui/rate.component';
import { BadgeComponent } from '@app/components/ui/badge.component';
import { AvatarComponent } from '@app/components/ui/avatar.component';
import { AvatarGroupComponent } from '@app/components/ui/avatar-group.component';
import { BreadcrumbComponent, Crumb } from '@app/components/ui/breadcrumb.component';
import { TagInputComponent } from '@app/components/ui/tag-input.component';
import { SkeletonComponent } from '@app/components/ui/skeleton.component';

@Component({
  selector: 'app-ui-advanced',
  standalone: true,
  imports: [
    CardComponent,
    IconComponent,
    TabsComponent,
    AccordionComponent,
    TooltipComponent,
    StepsComponent,
    RateComponent,
    BadgeComponent,
    AvatarComponent,
    AvatarGroupComponent,
    BreadcrumbComponent,
    TagInputComponent,
    SkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #tabOverview><p>Resumo geral do projeto, métricas e indicadores principais em um só lugar.</p></ng-template>
    <ng-template #tabActivity><p>Histórico de eventos recentes, notificações e ações realizadas pela equipe.</p></ng-template>
    <ng-template #tabSettings><p>Ajuste preferências, integrações e permissões da sua conta.</p></ng-template>

    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Componentes avançados</h1>
        <p class="mt-1 small text-muted-tx mb-0">
          Abas, acordeão, tooltips, etapas, avaliação, badges, avatares e mais — versão Bootstrap.
        </p>
      </div>

      <!-- Breadcrumb -->
      <app-card title="Breadcrumb" subtitle="Trilha de navegação" icon="chevron-right">
        <app-breadcrumb [items]="crumbs" />
      </app-card>

      <!-- Tabs -->
      <app-card title="Abas" subtitle="Painéis com aba ativa sublinhada" icon="grid">
        @if (tabs()) {
          <app-tabs [value]="tab()" (onChange)="tab.set($event)" [tabs]="tabs()!" />
        }
      </app-card>

      <!-- Accordion -->
      <div class="row g-4">
        <div class="col-12 col-xl-6">
          <app-card title="Acordeão" subtitle="Apenas um item aberto" icon="chevron-down">
            <app-accordion [defaultOpen]="[0]" [items]="accordionSingle" />
          </app-card>
        </div>
        <div class="col-12 col-xl-6">
          <app-card title="Acordeão múltiplo" subtitle="Vários itens abertos ao mesmo tempo" icon="chevron-down">
            <app-accordion [multiple]="true" [defaultOpen]="[0, 1]" [items]="accordionMulti" />
          </app-card>
        </div>
      </div>

      <!-- Tooltip -->
      <app-card title="Tooltips" subtitle="Posicionamento em quatro direções" icon="info">
        <div class="d-flex flex-wrap align-items-center gap-4">
          <app-tooltip content="Dica no topo" placement="top">
            <button class="btn btn-outline-secondary" style="height:2.5rem">Topo</button>
          </app-tooltip>
          <app-tooltip content="Dica embaixo" placement="bottom">
            <button class="btn btn-outline-secondary" style="height:2.5rem">Abaixo</button>
          </app-tooltip>
          <app-tooltip content="Dica à esquerda" placement="left">
            <button class="btn btn-outline-secondary" style="height:2.5rem">Esquerda</button>
          </app-tooltip>
          <app-tooltip content="Dica à direita" placement="right">
            <button class="btn btn-outline-secondary" style="height:2.5rem">Direita</button>
          </app-tooltip>
          <app-tooltip content="Mais informações" placement="top">
            <span class="d-inline-flex align-items-center justify-content-center rounded-3 text-muted-tx" style="height:2.5rem;width:2.5rem">
              <app-icon name="help" [size]="18" />
            </span>
          </app-tooltip>
        </div>
      </app-card>

      <!-- Steps -->
      <app-card title="Etapas" subtitle="Stepper horizontal com estados" icon="check">
        <app-steps [current]="step()" (onChange)="step.set($event)" [steps]="steps" />
        <div class="mt-4 d-flex justify-content-center gap-3">
          <button (click)="step.set(max(1, step() - 1))" class="btn btn-outline-secondary btn-sm" [disabled]="step() === 1">
            Anterior
          </button>
          <button (click)="step.set(min(4, step() + 1))" class="btn btn-brand btn-sm" [disabled]="step() === 4">
            Próximo
          </button>
        </div>
      </app-card>

      <div class="row g-4">
        <!-- Rate -->
        <div class="col-12 col-xl-6">
          <app-card title="Avaliação" subtitle="Estrelas com prévia no hover" icon="star">
            <div class="d-flex flex-column gap-4">
              <div class="d-flex align-items-center gap-3">
                <app-rate [value]="rate()" (onChange)="rate.set($event)" />
                <span class="small text-muted-tx">{{ rate() }} de 5</span>
              </div>
              <div class="d-flex align-items-center gap-3 border-top border-themed pt-4">
                <span class="small text-body">Somente leitura:</span>
                <app-rate [value]="4" [readonly]="true" [size]="18" />
              </div>
            </div>
          </app-card>
        </div>

        <!-- TagInput -->
        <div class="col-12 col-xl-6">
          <app-card title="Entrada de tags" subtitle="Digite e pressione Enter" icon="tag">
            <app-tag-input [value]="tags()" (onChange)="tags.set($event)" placeholder="Adicionar tecnologia…" />
            <p class="mt-2 small text-muted-tx mb-0">{{ tags().length }} tag(s) · use Backspace para remover a última</p>
          </app-card>
        </div>
      </div>

      <!-- Badges -->
      <app-card title="Badges" subtitle="Variantes soft e solid" icon="tag">
        <div class="d-flex flex-column gap-4">
          <div class="d-flex flex-wrap gap-2">
            <app-badge color="brand">Primário</app-badge>
            <app-badge color="success">Sucesso</app-badge>
            <app-badge color="warning">Aviso</app-badge>
            <app-badge color="error">Erro</app-badge>
            <app-badge color="gray">Neutro</app-badge>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <app-badge color="brand" variant="solid">Primário</app-badge>
            <app-badge color="success" variant="solid">Sucesso</app-badge>
            <app-badge color="warning" variant="solid">Aviso</app-badge>
            <app-badge color="error" variant="solid">Erro</app-badge>
            <app-badge color="gray" variant="solid">Neutro</app-badge>
          </div>
          <div class="d-flex flex-wrap gap-2 border-top border-themed pt-4">
            <app-badge color="success" [dot]="true">Online</app-badge>
            <app-badge color="warning" [dot]="true">Pendente</app-badge>
            <app-badge color="gray" [dot]="true">Offline</app-badge>
            <app-badge color="brand" icon="star">Premium</app-badge>
            <app-badge color="success" icon="check">Verificado</app-badge>
          </div>
        </div>
      </app-card>

      <!-- Avatars -->
      <app-card title="Avatares" subtitle="Imagem, iniciais, status e grupo" icon="user">
        <div class="d-flex flex-column gap-4">
          <div class="d-flex align-items-end gap-3">
            <app-avatar name="Ana Silva" size="xs" />
            <app-avatar name="Bruno Costa" size="sm" />
            <app-avatar name="Carla Dias" size="md" />
            <app-avatar name="Diego Luz" size="lg" />
            <app-avatar name="Erica Melo" size="xl" />
          </div>
          <div class="d-flex align-items-center gap-4 border-top border-themed pt-4">
            <div class="d-flex align-items-center gap-3">
              <app-avatar name="Marina Reis" status="online" />
              <div>
                <p class="small fw-medium text-heading mb-0">Marina Reis</p>
                <p class="small text-muted-tx mb-0">Online · Produto</p>
              </div>
            </div>
            <app-avatar name="João Pedro" status="busy" />
            <app-avatar name="Lia Souza" status="offline" />
          </div>
          <div class="border-top border-themed pt-4">
            <p class="mb-3 small fw-semibold text-uppercase text-muted-tx">Grupo empilhado</p>
            <app-avatar-group [extra]="5">
              <app-avatar name="Marina Costa" />
              <app-avatar name="Lucas Pinto" />
              <app-avatar name="André Sá" />
              <app-avatar name="Rafa Lima" />
            </app-avatar-group>
          </div>
        </div>
      </app-card>

      <!-- Skeleton -->
      <app-card title="Skeleton" subtitle="Placeholders de carregamento" icon="grid">
        <button
          card-toolbar
          (click)="loading.set(!loading())"
          class="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2"
        >
          <app-icon name="reset" [size]="15" />
          {{ loading() ? 'Mostrar conteúdo' : 'Mostrar loading' }}
        </button>

        @if (loading()) {
          <div class="d-flex flex-column gap-4">
            <div class="d-flex align-items-center gap-3">
              <app-skeleton variant="circle" [width]="48" [height]="48" />
              <div class="flex-grow-1 d-flex flex-column gap-2">
                <app-skeleton variant="line" width="40%" />
                <app-skeleton variant="line" width="25%" />
              </div>
            </div>
            <app-skeleton variant="rect" [height]="120" />
            <div class="d-flex flex-column gap-2">
              <app-skeleton variant="line" />
              <app-skeleton variant="line" width="90%" />
              <app-skeleton variant="line" width="75%" />
            </div>
          </div>
        } @else {
          <div class="d-flex flex-column gap-4">
            <div class="d-flex align-items-center gap-3">
              <app-avatar name="Time Produto" size="lg" />
              <div>
                <p class="small fw-semibold text-heading mb-0">Equipe de Produto</p>
                <p class="small text-muted-tx mb-0">12 membros ativos</p>
              </div>
            </div>
            <div class="d-flex align-items-center justify-content-center rounded-3 bg-brand-subtle small fw-medium text-brand" style="height:120px">
              Conteúdo carregado
            </div>
            <p class="small text-body mb-0">
              O conteúdo real substitui os placeholders assim que os dados terminam de carregar, evitando saltos de layout.
            </p>
          </div>
        }
      </app-card>
    </div>
  `,
})
export class UiAdvancedPageComponent implements AfterViewInit {
  private tabOverview = viewChild<TemplateRef<unknown>>('tabOverview');
  private tabActivity = viewChild<TemplateRef<unknown>>('tabActivity');
  private tabSettings = viewChild<TemplateRef<unknown>>('tabSettings');

  protected tab = signal(0);
  protected rate = signal(3);
  protected step = signal(2);
  protected tags = signal<string[]>(['Angular', 'Bootstrap', 'TypeScript']);
  protected loading = signal(true);

  protected tabs = signal<TabItem[] | null>(null);

  protected crumbs: Crumb[] = [
    { label: 'Início', href: '#', icon: 'dashboard' },
    { label: 'Componentes', href: '#' },
    { label: 'Avançados' },
  ];

  protected accordionSingle: AccordionItem[] = [
    { title: 'O que está incluído?', icon: 'package', content: 'Todos os componentes de UI, temas claro e escuro, e exemplos prontos.' },
    { title: 'Posso personalizar as cores?', icon: 'palette', content: 'Sim, todas as cores usam tokens de design configuráveis em tempo de execução.' },
    { title: 'Há suporte a TypeScript?', icon: 'type', content: 'Completo — todos os componentes possuem props tipadas.' },
  ];

  protected accordionMulti: AccordionItem[] = [
    { title: 'Entrega', content: 'Enviamos para todo o Brasil em até 5 dias úteis.' },
    { title: 'Trocas e devoluções', content: 'Você tem até 30 dias para solicitar a troca.' },
    { title: 'Garantia', content: 'Todos os produtos têm garantia de 12 meses.' },
  ];

  protected steps: Step[] = [
    { label: 'Carrinho', description: 'Itens selecionados' },
    { label: 'Endereço', description: 'Entrega' },
    { label: 'Pagamento', description: 'Cartão ou Pix' },
    { label: 'Confirmação', description: 'Pedido feito' },
  ];

  protected min = Math.min;
  protected max = Math.max;

  constructor() {
    inject(UiService).setPageTitle('Componentes avançados');
  }

  ngAfterViewInit() {
    this.tabs.set([
      { label: 'Visão geral', icon: 'dashboard', content: this.tabOverview()! },
      { label: 'Atividade', icon: 'bell', content: this.tabActivity()! },
      { label: 'Configurações', icon: 'settings', content: this.tabSettings()! },
    ]);
  }
}
