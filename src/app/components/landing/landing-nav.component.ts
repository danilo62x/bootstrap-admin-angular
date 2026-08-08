import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface NavLink {
  id: string;
  label: string;
}

const LINKS: NavLink[] = [
  { id: 'features', label: 'Recursos' },
  { id: 'pricing', label: 'Preços' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contato' },
];

@Component({
  selector: 'app-landing-nav',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .ln-hdr { z-index: 50; transition: background-color .2s, border-color .2s; }
      .ln-link, .ln-cta-ghost { background: transparent; border: 0; }
      .ln-link:hover, .ln-cta-ghost:hover { background: var(--tx-border-subtle); color: var(--tx-text-heading) !important; }
      .ln-container { max-width: 80rem; }
      .icon-btn:hover { background: var(--tx-border-subtle); }
    `,
  ],
  template: `
    <header
      class="ln-hdr sticky-top w-100"
      [class]="scrolled() ? 'surface-header border-bottom border-themed shadow-theme-sm' : 'border-bottom border-transparent'"
    >
      <div class="ln-container mx-auto d-flex align-items-center justify-content-between px-3 px-sm-4" style="height:4rem">
        <button type="button" (click)="scrollTo('hero')" class="btn d-flex align-items-center gap-2 focus-ring rounded-3 p-0">
          <span class="d-flex align-items-center justify-content-center rounded-3 bg-brand fs-5 fw-bold text-white shadow-theme-md" style="height:2.25rem;width:2.25rem">
            A
          </span>
          <span class="fs-5 fw-bold text-heading">Admin Template</span>
        </button>

        <nav class="d-none d-md-flex align-items-center gap-1">
          @for (link of links; track link.id) {
            <button type="button" (click)="scrollTo(link.id)" class="ln-link rounded-3 px-3 py-2 small fw-medium text-body">
              {{ link.label }}
            </button>
          }
        </nav>

        <div class="d-flex align-items-center gap-2">
          <button
            type="button"
            (click)="ui.toggleDarkMode()"
            aria-label="Alternar tema"
            class="icon-btn btn d-flex align-items-center justify-content-center rounded-circle border border-themed text-body p-0"
            style="height:2.5rem;width:2.5rem"
          >
            <app-icon [name]="ui.darkMode() ? 'sun' : 'moon'" [size]="18" />
          </button>

          <a routerLink="/login" class="ln-cta-ghost d-none d-sm-inline-flex align-items-center rounded-3 px-4 small fw-medium text-body text-decoration-none" style="height:2.5rem">
            Entrar
          </a>
          <a routerLink="/register" class="btn btn-brand d-none d-sm-inline-flex align-items-center px-4 small fw-medium focus-ring" style="height:2.5rem">
            Começar agora
          </a>

          <button
            type="button"
            (click)="open.set(!open())"
            aria-label="Abrir menu"
            [attr.aria-expanded]="open()"
            class="icon-btn btn d-flex d-md-none align-items-center justify-content-center rounded-circle border border-themed text-body p-0"
            style="height:2.5rem;width:2.5rem"
          >
            <app-icon [name]="open() ? 'x' : 'menu'" [size]="20" />
          </button>
        </div>
      </div>

      @if (open()) {
        <div class="surface-card border-top border-themed d-md-none">
          <nav class="ln-container mx-auto d-flex flex-column gap-1 px-3 py-4 px-sm-4">
            @for (link of links; track link.id) {
              <button type="button" (click)="scrollTo(link.id)" class="ln-link rounded-3 px-3 py-2 text-start small fw-medium text-body">
                {{ link.label }}
              </button>
            }
            <div class="mt-2 d-flex flex-column gap-2 border-top border-themed pt-3">
              <a routerLink="/login" (click)="open.set(false)" class="d-flex align-items-center justify-content-center rounded-3 border border-themed small fw-medium text-body text-decoration-none" style="height:2.75rem">
                Entrar
              </a>
              <a routerLink="/register" (click)="open.set(false)" class="btn btn-brand d-flex align-items-center justify-content-center small fw-medium" style="height:2.75rem">
                Começar agora
              </a>
            </div>
          </nav>
        </div>
      }
    </header>
  `,
})
export class LandingNavComponent {
  protected ui = inject(UiService);
  protected links = LINKS;
  protected open = signal(false);
  protected scrolled = signal(false);

  constructor() {
    this.onScroll();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 8);
  }

  scrollTo(id: string) {
    this.open.set(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
