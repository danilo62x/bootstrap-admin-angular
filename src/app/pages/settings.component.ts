import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService, type FontSize } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { SwitchComponent } from '@app/components/ui/switch-toggle.component';

interface Palette {
  name: string;
  vars: Record<string, string>;
}

const PALETTES: Palette[] = [
  // Every palette MUST define ALL sidebar tokens so switching palettes resets prior selection.
  { name: 'Indigo (padrão)', vars: { '--color-brand-500': '#465fff', '--color-brand-600': '#3641f5', '--tx-sidebar-bg': '#ffffff', '--tx-sidebar-active-bg': '#ecf3ff', '--tx-sidebar-text': '#475467', '--tx-sidebar-text-active': '#465fff' } },
  { name: 'Esmeralda', vars: { '--color-brand-500': '#10b981', '--color-brand-600': '#059669', '--tx-sidebar-bg': '#0f3a2e', '--tx-sidebar-active-bg': 'rgba(16,185,129,0.18)', '--tx-sidebar-text': '#a7f3d0', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Violeta', vars: { '--color-brand-500': '#8b5cf6', '--color-brand-600': '#7c3aed', '--tx-sidebar-bg': '#1e1b4b', '--tx-sidebar-active-bg': 'rgba(139,92,246,0.2)', '--tx-sidebar-text': '#c4b5fd', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Tangerina', vars: { '--color-brand-500': '#f97316', '--color-brand-600': '#ea580c', '--tx-sidebar-bg': '#1c1917', '--tx-sidebar-active-bg': 'rgba(249,115,22,0.18)', '--tx-sidebar-text': '#fdba74', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Rosa', vars: { '--color-brand-500': '#ec4899', '--color-brand-600': '#db2777', '--tx-sidebar-bg': '#2d1b35', '--tx-sidebar-active-bg': 'rgba(236,72,153,0.2)', '--tx-sidebar-text': '#f9a8d4', '--tx-sidebar-text-active': '#ffffff' } },
  { name: 'Ciano', vars: { '--color-brand-500': '#06b6d4', '--color-brand-600': '#0891b2', '--tx-sidebar-bg': '#083344', '--tx-sidebar-active-bg': 'rgba(6,182,212,0.2)', '--tx-sidebar-text': '#a5f3fc', '--tx-sidebar-text-active': '#ffffff' } },
];

const THEME_GROUPS = [
  { title: 'Cores principais', vars: [
    { key: '--color-brand-500', label: 'Primária' },
    { key: '--color-success-500', label: 'Sucesso' },
    { key: '--color-warning-500', label: 'Aviso' },
    { key: '--color-error-500', label: 'Perigo' },
    { key: '--color-blue-light-500', label: 'Info' },
  ]},
  { title: 'Menu lateral', vars: [
    { key: '--tx-sidebar-bg', label: 'Fundo' },
    { key: '--tx-sidebar-text', label: 'Texto' },
    { key: '--tx-sidebar-active-bg', label: 'Fundo ativo' },
  ]},
  { title: 'Layout', vars: [
    { key: '--tx-body-bg', label: 'Fundo da página' },
    { key: '--tx-card-bg', label: 'Cards' },
    { key: '--tx-header-bg', label: 'Header' },
    { key: '--tx-border', label: 'Bordas' },
  ]},
  { title: 'Tipografia', vars: [
    { key: '--tx-text-heading', label: 'Títulos' },
    { key: '--tx-text', label: 'Texto principal' },
    { key: '--tx-text-muted', label: 'Texto secundário' },
  ]},
];

const FONT_SIZES: Array<{ value: FontSize; label: string }> = [
  { value: 'sm', label: 'Pequena' },
  { value: 'base', label: 'Normal' },
  { value: 'lg', label: 'Grande' },
  { value: 'xl', label: 'Extra' },
];

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent, SwitchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .opt-btn { background: transparent; transition: all .15s; }
      .opt-btn.active { border-color: var(--color-brand-500) !important; background: var(--color-brand-50); color: var(--color-brand-600) !important; }
      .pal-btn { background: transparent; border: 2px solid var(--tx-border); transition: all .15s; }
      .pal-btn.active { border-color: var(--color-brand-500) !important; box-shadow: var(--shadow-theme-md); }
      .pal-btn:not(.active):hover { border-color: var(--color-brand-300); }
      .pal-line { height: 3px; background: rgba(255,255,255,.3); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Configurações</h1>
        <p class="mt-1 small text-muted-tx mb-0">Personalize a aparência, layout e preferências da conta.</p>
      </div>

      <div class="row g-4">
        <div class="col-12 col-xl-8 d-flex flex-column gap-4">
          <app-card title="Aparência" subtitle="Tema, idioma e tamanho de fonte" icon="palette">
            <div class="d-flex flex-column gap-4">
              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Tema</label>
                <div class="d-flex gap-2">
                  <button type="button" class="opt-btn d-inline-flex align-items-center gap-2 rounded-3 border px-4 small fw-medium" [class]="!ui.darkMode() ? 'active' : 'border-themed text-body'" (click)="ui.setDarkMode(false)" style="height:2.5rem">
                    <app-icon name="sun" [size]="16" /> Claro
                  </button>
                  <button type="button" class="opt-btn d-inline-flex align-items-center gap-2 rounded-3 border px-4 small fw-medium" [class]="ui.darkMode() ? 'active' : 'border-themed text-body'" (click)="ui.setDarkMode(true)" style="height:2.5rem">
                    <app-icon name="moon" [size]="16" /> Escuro
                  </button>
                </div>
              </div>

              <div class="border-top border-themed pt-4">
                <label class="mb-2 d-block small fw-medium text-heading">Tamanho da fonte</label>
                <div class="d-flex flex-wrap gap-2">
                  @for (size of fontSizes; track size.value) {
                    <button type="button" class="opt-btn d-inline-flex align-items-center gap-2 rounded-3 border px-4 small fw-medium" [class]="ui.fontSize() === size.value ? 'active' : 'border-themed text-body'" (click)="ui.setFontSize(size.value)" style="height:2.5rem">{{ size.label }}</button>
                  }
                </div>
              </div>
            </div>
          </app-card>

          <app-card title="Paletas de cores" subtitle="Aplique um conjunto pré-definido" icon="palette">
            <div class="row g-3">
              @for (p of palettes; track p.name; let idx = $index) {
                <div class="col-6 col-sm-4">
                  <button type="button" class="pal-btn w-100 overflow-hidden rounded-3 text-start" [class.active]="activePalette() === idx" (click)="applyPalette(idx)">
                    <div class="d-flex" style="height:4rem">
                      <div class="d-flex flex-grow-1 align-items-center justify-content-center" [style.background]="p.vars['--color-brand-500']">
                        @if (activePalette() === idx) {
                          <app-icon name="check" [size]="20" class="text-white" [strokeWidth]="2.5" />
                        }
                      </div>
                      <div class="d-flex flex-column justify-content-center gap-1 px-1" style="width:1.5rem" [style.background]="p.vars['--tx-sidebar-bg'] || '#1a2231'">
                        <span class="pal-line d-block rounded-1"></span>
                        <span class="pal-line d-block rounded-1"></span>
                        <span class="pal-line d-block rounded-1"></span>
                      </div>
                    </div>
                    <div class="px-2 py-1 text-center small fw-medium text-heading" style="background: var(--tx-card-bg)">{{ p.name }}</div>
                  </button>
                </div>
              }
            </div>
          </app-card>

          <app-card title="Personalização avançada" subtitle="Ajuste cada cor individualmente" icon="settings">
            <div class="d-flex flex-column gap-4">
              @for (group of themeGroups; track group.title) {
                <div>
                  <p class="mb-2 small fw-semibold text-uppercase text-muted-tx">{{ group.title }}</p>
                  <div class="d-flex flex-column gap-2">
                    @for (def of group.vars; track def.key) {
                      <div class="d-flex align-items-center gap-3 rounded-3 border border-themed px-3 py-2">
                        <span class="flex-grow-1 small text-heading">{{ def.label }}</span>
                        <span class="flex-shrink-0 rounded-2 border border-themed" style="height:1.25rem;width:1.25rem" [style.background]="ui.getThemeVar(def.key)"></span>
                        <input type="color" [value]="ui.getThemeVar(def.key)" class="form-control form-control-color p-0 border-0" style="height:2rem;width:2.5rem" (input)="onColorChange(def.key, $event)" />
                      </div>
                    }
                  </div>
                </div>
              }

              <div class="d-flex align-items-center gap-3 border-top border-themed pt-4">
                <button type="button" class="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2" (click)="resetTheme()">
                  <app-icon name="reset" [size]="14" /> Restaurar padrões
                </button>
                <span class="small text-muted-tx">Remove todas as customizações e restaura as cores originais</span>
              </div>
            </div>
          </app-card>

          <app-card title="Layout" subtitle="Ajustes do menu lateral" icon="grid">
            <div class="d-flex flex-column gap-4">
              <div>
                <div class="mb-2 d-flex align-items-center justify-content-between">
                  <label class="small fw-medium text-heading">Largura do menu</label>
                  <span class="rounded-2 bg-brand-subtle px-2 py-1 small fw-semibold text-brand">{{ ui.sidebarWidth() }}px</span>
                </div>
                <input type="range" min="200" max="360" step="5" [value]="ui.sidebarWidth()" (input)="onSidebarWidth($event)" class="form-range" />
                <div class="mt-1 d-flex justify-content-between small text-muted-tx">
                  <span>200px</span>
                  <span>360px</span>
                </div>
              </div>
              <div class="d-flex align-items-center justify-content-between rounded-3 border border-themed p-3">
                <div>
                  <p class="small fw-medium text-heading mb-0">Menu compacto</p>
                  <p class="small text-muted-tx mb-0">Mostra apenas ícones</p>
                </div>
                <app-switch [checked]="ui.sidebarCollapsed()" (checkedChange)="ui.toggleSidebar()" />
              </div>
            </div>
          </app-card>
        </div>

        <div class="col-12 col-xl-4 d-flex flex-column gap-4">
          <app-card title="Preview do tema" icon="eye">
            <div class="overflow-hidden rounded-3 border border-themed">
              <div class="d-flex" style="height:8rem">
                <div class="d-flex flex-column gap-1 p-2" style="width:3rem" [style.background]="ui.getThemeVar('--tx-sidebar-bg')">
                  <span class="d-block rounded-1" style="height:.5rem" [style.background]="ui.getThemeVar('--color-brand-500')"></span>
                  <span class="d-block rounded-1" style="height:.5rem;background:rgba(255,255,255,.2)"></span>
                  <span class="d-block rounded-1" style="height:.5rem;background:rgba(255,255,255,.2)"></span>
                </div>
                <div class="flex-grow-1" [style.background]="ui.getThemeVar('--tx-body-bg')">
                  <div class="border-bottom" style="height:1.5rem" [style.background]="ui.getThemeVar('--tx-header-bg')" [style.border-color]="ui.getThemeVar('--tx-border')"></div>
                  <div class="d-flex gap-1 p-2">
                    <div class="flex-grow-1 rounded-2 p-1" [style.background]="ui.getThemeVar('--tx-card-bg')">
                      <span class="d-block rounded-1" style="height:.25rem" [style.background]="ui.getThemeVar('--color-brand-500')"></span>
                    </div>
                    <div class="flex-grow-1 rounded-2 p-1" [style.background]="ui.getThemeVar('--tx-card-bg')">
                      <span class="d-block rounded-1" style="height:.25rem" [style.background]="ui.getThemeVar('--color-success-500')"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <dl class="mt-3 d-flex flex-column gap-2 small mb-0">
              <div class="d-flex justify-content-between"><dt class="text-muted-tx">Largura do menu</dt><dd class="fw-semibold text-heading mb-0">{{ ui.sidebarWidth() }}px</dd></div>
              <div class="d-flex justify-content-between"><dt class="text-muted-tx">Estado</dt><dd class="fw-semibold text-heading mb-0">{{ ui.sidebarCollapsed() ? 'Compacto' : 'Expandido' }}</dd></div>
              <div class="d-flex justify-content-between"><dt class="text-muted-tx">Tema</dt><dd class="fw-semibold text-heading mb-0">{{ ui.darkMode() ? 'Escuro' : 'Claro' }}</dd></div>
            </dl>
          </app-card>

          <app-card title="Cookies" icon="cookie">
            <div class="small text-body">
              <p class="mb-3">Status: <span [class]="ui.cookiesAccepted() ? 'text-success fw-semibold' : 'text-warning fw-semibold'">{{ ui.cookiesAccepted() ? 'Aceitos' : 'Não aceitos' }}</span></p>
              <button type="button" class="btn btn-outline-secondary btn-sm" (click)="ui.openCookieBanner()">Reabrir banner</button>
            </div>
          </app-card>

          <app-card title="Sobre o template" icon="info">
            <ul class="d-flex flex-column gap-2 small text-body list-unstyled mb-0">
              <li><strong class="text-heading">Angular 19</strong> + standalone + signals</li>
              <li><strong class="text-heading">Bootstrap 5.3</strong> via SCSS</li>
              <li><strong class="text-heading">TypeScript 5</strong> estrito</li>
            </ul>
          </app-card>
        </div>
      </div>
    </div>
  `,
})
export class SettingsPageComponent implements OnInit {
  protected ui = inject(UiService);
  protected palettes = PALETTES;
  protected themeGroups = THEME_GROUPS;
  protected fontSizes = FONT_SIZES;
  protected activePalette = signal(-1);

  ngOnInit() {
    this.ui.setPageTitle('Configurações');
  }

  applyPalette(idx: number) {
    this.activePalette.set(idx);
    for (const [k, v] of Object.entries(this.palettes[idx].vars)) {
      this.ui.setThemeVar(k, v);
    }
    this.ui.notifySuccess(`Paleta "${this.palettes[idx].name}" aplicada`);
  }

  onColorChange(key: string, e: Event) {
    this.activePalette.set(-1);
    this.ui.setThemeVar(key, (e.target as HTMLInputElement).value);
  }

  resetTheme() {
    this.ui.resetThemeVars();
    this.activePalette.set(-1);
    this.ui.notify('Tema restaurado para os padrões', 'info');
  }

  onSidebarWidth(e: Event) {
    this.ui.setSidebarWidth(Number((e.target as HTMLInputElement).value));
  }
}
