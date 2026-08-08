import { ChangeDetectionStrategy, Component, ElementRef, HostListener, computed, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { AuthService } from '@app/core/services/auth.service';
import { IconComponent } from '../ui/icon-base.component';
import { LanguageSwitcherComponent } from '../ui/language-switcher.component';

const NOTIFICATIONS = [
  { id: 1, title: 'Novo pedido #00231 recebido', time: 'Há 5 min', read: false },
  { id: 2, title: 'Pagamento confirmado de Marina Costa', time: 'Há 32 min', read: false },
  { id: 3, title: 'Pedro Alves se cadastrou', time: 'Há 1 hora', read: false },
  { id: 4, title: 'Backup semanal concluído', time: 'Ontem', read: true },
];

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, IconComponent, LanguageSwitcherComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .hdr { z-index: 30; }
      .icon-btn { color: var(--tx-text-muted); }
      .icon-btn:hover { background: var(--tx-border-subtle); }
      .search-box { height: 2.5rem; width: 260px; background: var(--tx-border-subtle); padding-left: 2.5rem; padding-right: 3rem; }
      @media (min-width: 1200px) { .search-box { width: 400px; } }
      .search-icon { left: .75rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
      .search-kbd { right: .75rem; top: 50%; transform: translateY(-50%); }
      .menu-item:hover { background: var(--tx-border-subtle); }
      .logout-item:hover { background: var(--color-error-50, #fef3f2); }
      .notif-list > li + li { border-top: 1px solid var(--tx-border); }
      .ping { animation: ping 1s cubic-bezier(0,0,.2,1) infinite; }
      @keyframes ping { 75%,100% { transform: scale(2); opacity: 0; } }
    `,
  ],
  template: `
    <header class="hdr surface-header sticky-top d-flex w-100 border-bottom">
      <div class="d-flex flex-grow-1 align-items-center justify-content-between gap-4 px-3 py-3 px-md-4">
        <div class="d-flex align-items-center gap-3">
          <button
            type="button"
            class="icon-btn btn d-flex align-items-center justify-content-center rounded-3 border border-themed p-0"
            style="height:2.5rem;width:2.5rem"
            (click)="onToggleSidebar()"
            aria-label="Toggle sidebar"
          >
            <app-icon name="menu" [size]="20" />
          </button>

          <div class="d-none d-md-block">
            <div class="position-relative">
              <span class="search-icon position-absolute text-muted-tx">
                <app-icon name="search" [size]="18" />
              </span>
              <input
                type="text"
                placeholder="Buscar ou digitar comando..."
                class="search-box form-control border-themed text-body focus-ring"
              />
              <kbd class="search-kbd position-absolute rounded border border-themed surface-card px-2 py-1 small text-muted-tx">⌘ K</kbd>
            </div>
          </div>
        </div>

        <div class="d-flex align-items-center gap-2">
          <app-language-switcher />
          <button
            type="button"
            class="icon-btn btn d-flex align-items-center justify-content-center rounded-circle border border-themed p-0"
            style="height:2.5rem;width:2.5rem"
            (click)="ui.toggleDarkMode()"
            aria-label="Toggle dark mode"
          >
            <app-icon [name]="ui.darkMode() ? 'sun' : 'moon'" [size]="18" />
          </button>

          <div class="position-relative" #notifWrap>
            <button
              type="button"
              class="icon-btn btn position-relative d-flex align-items-center justify-content-center rounded-circle border border-themed p-0"
              style="height:2.5rem;width:2.5rem"
              (click)="notifOpen.set(!notifOpen())"
            >
              <app-icon name="bell" [size]="18" />
              <span class="position-absolute d-flex" style="top:.375rem;right:.375rem;height:.5rem;width:.5rem">
                <span class="ping position-absolute d-inline-flex w-100 h-100 rounded-circle bg-danger opacity-75"></span>
                <span class="position-relative d-inline-flex rounded-circle bg-danger" style="height:.5rem;width:.5rem"></span>
              </span>
            </button>
            @if (notifOpen()) {
              <div class="surface-card position-absolute end-0 mt-2 rounded-3 border border-themed shadow-theme-lg" style="width:20rem">
                <div class="d-flex align-items-center justify-content-between border-bottom border-themed px-3 py-3">
                  <p class="small fw-semibold text-heading mb-0">Notificações</p>
                  <span class="rounded-pill bg-brand-subtle px-2 py-1 fw-medium text-brand" style="font-size:10px">3 novas</span>
                </div>
                <ul class="notif-list overflow-y-auto list-unstyled mb-0" style="max-height:18rem">
                  @for (n of notifications; track n.id) {
                    <li class="menu-item d-flex gap-3 px-3 py-3">
                      <span class="mt-1 d-flex flex-shrink-0 rounded-circle" style="height:.5rem;width:.5rem" [class]="n.read ? 'bg-secondary' : 'bg-brand'"></span>
                      <div class="flex-grow-1">
                        <p class="small fw-medium text-heading mb-0">{{ n.title }}</p>
                        <p class="small text-muted-tx mb-0">{{ n.time }}</p>
                      </div>
                    </li>
                  }
                </ul>
                <div class="border-top border-themed px-3 py-2">
                  <button class="btn btn-link w-100 small fw-medium text-brand p-0">Ver todas</button>
                </div>
              </div>
            }
          </div>

          <div class="position-relative" #userWrap>
            <button type="button" class="btn d-flex align-items-center gap-3 ms-1 p-0" (click)="dropdownOpen.set(!dropdownOpen())">
              <span class="d-none d-lg-block text-end">
                <span class="d-block small fw-medium text-heading">{{ auth.user()?.name ?? 'Convidado' }}</span>
                <span class="d-block small text-muted-tx">{{ auth.user()?.role ?? '—' }}</span>
              </span>
              <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fw-semibold text-white" style="height:2.5rem;width:2.5rem">{{ initials() }}</span>
              <app-icon name="chevron-down" [size]="16" class="text-muted-tx" />
            </button>

            @if (dropdownOpen()) {
              <div class="surface-card position-absolute end-0 mt-2 rounded-3 border border-themed shadow-theme-lg" style="width:14rem">
                <div class="border-bottom border-themed px-3 py-3">
                  <p class="small fw-medium text-heading mb-0">{{ auth.user()?.name ?? 'Convidado' }}</p>
                  <p class="small text-muted-tx mb-0">{{ auth.user()?.email ?? '' }}</p>
                </div>
                <ul class="py-1 list-unstyled mb-0">
                  <li>
                    <a routerLink="/profile" class="menu-item d-flex align-items-center gap-2 px-3 py-2 small text-body text-decoration-none" (click)="dropdownOpen.set(false)">
                      <app-icon name="user" [size]="16" /> Meu perfil
                    </a>
                  </li>
                  <li>
                    <a routerLink="/settings" class="menu-item d-flex align-items-center gap-2 px-3 py-2 small text-body text-decoration-none" (click)="dropdownOpen.set(false)">
                      <app-icon name="settings" [size]="16" /> Configurações
                    </a>
                  </li>
                  <li>
                    <button type="button" class="menu-item btn d-flex w-100 align-items-center gap-2 px-3 py-2 small text-body text-start" (click)="openCookies()">
                      <app-icon name="cookie" [size]="16" /> Preferências de cookies
                    </button>
                  </li>
                </ul>
                <div class="border-top border-themed py-1">
                  <button type="button" class="logout-item btn d-flex w-100 align-items-center gap-2 px-3 py-2 small text-danger text-start" (click)="handleLogout()">
                    <app-icon name="logout" [size]="16" /> Sair
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  protected ui = inject(UiService);
  protected auth = inject(AuthService);
  private router = inject(Router);

  protected readonly notifications = NOTIFICATIONS;
  protected dropdownOpen = signal(false);
  protected notifOpen = signal(false);

  private notifWrap = viewChild<ElementRef<HTMLDivElement>>('notifWrap');
  private userWrap = viewChild<ElementRef<HTMLDivElement>>('userWrap');

  initials = computed(() => {
    const u = this.auth.user();
    if (!u) return '?';
    return u.name.split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
  });

  @HostListener('document:click', ['$event'])
  onClick(e: MouseEvent) {
    const userEl = this.userWrap()?.nativeElement;
    if (userEl && !userEl.contains(e.target as Node)) this.dropdownOpen.set(false);
    const notifEl = this.notifWrap()?.nativeElement;
    if (notifEl && !notifEl.contains(e.target as Node)) this.notifOpen.set(false);
  }

  onToggleSidebar() {
    if (window.innerWidth < 1024) this.ui.toggleSidebarMobile();
    else this.ui.toggleSidebar();
  }

  openCookies() {
    this.dropdownOpen.set(false);
    this.ui.openCookieBanner();
  }

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/login']);
    this.dropdownOpen.set(false);
  }
}
