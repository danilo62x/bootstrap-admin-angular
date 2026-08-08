import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { UiService } from '@app/core/services/ui.service';
import { AuthService } from '@app/core/services/auth.service';
import { MenuService, type MenuItem } from '@app/core/services/menu.service';
import { IconComponent } from '../ui/icon-base.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .sb {
        position: fixed; left: 0; top: 0; z-index: 50; height: 100vh;
        border-right: 1px solid var(--tx-sidebar-border);
        transform: translateX(-100%);
        transition: transform .3s, width .3s;
      }
      .sb.open { transform: translateX(0); }
      .sb.no-anim { transition: none; user-select: none; }
      @media (min-width: 992px) {
        .sb { position: static; transform: translateX(0); }
      }
      .sb-handle { width: .375rem; cursor: ew-resize; }
      .sb-handle-bar { width: .25rem; height: 3rem; transition: all .2s; }
      .sb-handle:hover .sb-handle-bar.idle { background: var(--color-brand-400); }
      .sb-section-title { font-size: 11px; letter-spacing: .05em; }
      .sb-nav-link {
        display: flex; align-items: center; gap: .75rem;
        border-radius: .5rem; padding: .5rem .75rem; font-size: .875rem; font-weight: 500;
        transition: background-color .15s, color .15s; text-decoration: none; width: 100%;
        background: transparent; border: 0;
      }
      .sb-nav-link.collapsed { justify-content: center; }
      .sb-nav-link.child { padding-top: .375rem; padding-bottom: .375rem; }
      .rot-180 { transform: rotate(180deg); }
      .sb-chev { transition: transform .15s; }
    `,
  ],
  template: `
    <aside
      [style.width]="ui.sidebarStyleWidth()"
      class="sb surface-sidebar d-flex flex-column px-3"
      style="overflow-y:hidden"
      [class.open]="ui.sidebarMobileOpen()"
      [class.no-anim]="dragging()"
    >
      @if (!ui.sidebarCollapsed()) {
        <div
          class="sb-handle position-absolute end-0 top-0 h-100 d-none d-lg-block"
          [style.background]="dragging() ? 'rgba(70, 95, 255, 0.4)' : ''"
          (mousedown)="startDrag($event)"
          (dblclick)="ui.setSidebarWidth(290)"
          title="Arraste para redimensionar • Duplo clique para resetar"
        >
          <span
            class="sb-handle-bar position-absolute end-0 top-50 translate-middle-y rounded-start-pill"
            [class]="dragging() ? 'bg-brand' : 'idle bg-transparent'"
          ></span>
        </div>
      }

      <div class="d-flex align-items-center pt-4 pb-4" [class]="ui.sidebarCollapsed() ? 'justify-content-center' : 'justify-content-between'">
        <a routerLink="/dashboard" class="d-flex align-items-center gap-2 text-decoration-none">
          <span class="d-flex align-items-center justify-content-center rounded-3 bg-brand text-white shadow-theme-sm" style="height:2.25rem;width:2.25rem">
            <span class="fw-bold">A</span>
          </span>
          @if (!ui.sidebarCollapsed()) {
            <span data-brand-text class="fs-5 fw-semibold">Admin</span>
          }
        </a>
        @if (!ui.sidebarCollapsed()) {
          <button
            type="button"
            class="is-sidebar-inactive d-none d-lg-flex align-items-center justify-content-center rounded-3 border border-themed btn p-0"
            style="height:2rem;width:2rem"
            (click)="ui.toggleSidebar()"
            title="Recolher menu"
          >
            <app-icon name="chevron-right" [size]="14" class="rot-180" />
          </button>
        }
      </div>

      <div class="d-flex flex-column gap-4 overflow-y-auto no-scrollbar pb-4">
        @for (section of menu.sections; track section.title) {
          <nav>
            @if (!ui.sidebarCollapsed()) {
              <h3 class="sb-section-title mb-2 px-2 fw-semibold text-uppercase">{{ section.title }}</h3>
            }
            <ul class="d-flex flex-column gap-1 list-unstyled mb-0">
              @for (item of section.items; track item.label) {
                <li>
                  @if (item.href) {
                    <a
                      [routerLink]="item.href"
                      [class]="linkClass(isActive(item.href), false)"
                      [title]="ui.sidebarCollapsed() ? item.label : null"
                    >
                      <app-icon [name]="item.icon" [size]="20" />
                      @if (!ui.sidebarCollapsed()) { <span class="flex-grow-1">{{ item.label }}</span> }
                    </a>
                  } @else if (item.children) {
                    <button
                      type="button"
                      [class]="linkClass(isGroupActive(item), false)"
                      (click)="toggleGroup(item.label)"
                      [title]="ui.sidebarCollapsed() ? item.label : null"
                    >
                      <app-icon [name]="item.icon" [size]="20" />
                      @if (!ui.sidebarCollapsed()) {
                        <span class="flex-grow-1 text-start">{{ item.label }}</span>
                        <app-icon
                          name="chevron-down"
                          [size]="14"
                          [class]="'sb-chev ' + (isGroupOpen(item.label) ? 'rot-180' : '')"
                        />
                      }
                    </button>
                    @if (isGroupOpen(item.label) && !ui.sidebarCollapsed()) {
                      <ul class="mt-1 ms-3 d-flex flex-column gap-1 border-start border-themed ps-3 list-unstyled">
                        @for (child of item.children; track child.label) {
                          @if (child.href) {
                            <li>
                              <a [routerLink]="child.href" [class]="linkClass(isActive(child.href), true)">
                                <span class="flex-grow-1">{{ child.label }}</span>
                              </a>
                            </li>
                          }
                        }
                      </ul>
                    }
                  }
                </li>
              }
            </ul>
          </nav>
        }
      </div>

      <div class="mt-auto border-top border-themed py-4">
        <button
          type="button"
          [class]="linkClass(false, false)"
          [title]="ui.sidebarCollapsed() ? 'Sair' : null"
          (click)="handleLogout()"
        >
          <app-icon name="logout" [size]="20" />
          @if (!ui.sidebarCollapsed()) { <span>Sair</span> }
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent implements OnInit, OnDestroy {
  protected ui = inject(UiService);
  protected menu = inject(MenuService);
  private auth = inject(AuthService);
  private router = inject(Router);

  private openGroups = signal<Set<string>>(new Set());
  private currentPath = signal('');
  protected dragging = signal(false);

  private rafId = 0;
  private pendingWidth = 0;
  private routerSub?: Subscription;
  private dragMoveHandler?: (e: MouseEvent) => void;
  private dragStopHandler?: () => void;

  ngOnInit() {
    this.currentPath.set(this.router.url);
    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.currentPath.set(e.urlAfterRedirects);
        this.autoOpenActiveGroups();
      });
    this.autoOpenActiveGroups();
  }

  ngOnDestroy() {
    this.routerSub?.unsubscribe();
    if (this.dragMoveHandler) document.removeEventListener('mousemove', this.dragMoveHandler);
    document.body.style.cursor = '';
  }

  isActive(href: string): boolean {
    const path = this.currentPath();
    return path === href || path.startsWith(href + '/');
  }

  isGroupActive(item: MenuItem): boolean {
    return !!item.children?.some((c) => c.href && this.isActive(c.href));
  }

  isGroupOpen(label: string): boolean {
    return this.openGroups().has(label);
  }

  toggleGroup(label: string) {
    this.openGroups.update((s) => {
      const next = new Set(s);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  }

  private autoOpenActiveGroups() {
    this.openGroups.update((s) => {
      const next = new Set(s);
      for (const section of this.menu.sections) {
        for (const item of section.items) {
          if (item.children && this.isGroupActive(item)) next.add(item.label);
        }
      }
      return next;
    });
  }

  linkClass(active: boolean, child: boolean): string {
    const base = `sb-nav-link ${
      this.ui.sidebarCollapsed() && !child ? 'collapsed' : ''
    } ${child ? 'child' : ''}`;
    return active ? `${base} is-sidebar-active` : `${base} is-sidebar-inactive`;
  }

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  startDrag(e: MouseEvent) {
    if (this.ui.sidebarCollapsed()) return;
    e.preventDefault();
    this.dragging.set(true);
    document.body.style.cursor = 'ew-resize';
    this.dragMoveHandler = (ev: MouseEvent) => {
      this.pendingWidth = ev.clientX;
      if (this.rafId) return;
      this.rafId = requestAnimationFrame(() => {
        this.ui.setSidebarWidth(this.pendingWidth);
        this.rafId = 0;
      });
    };
    this.dragStopHandler = () => {
      this.dragging.set(false);
      document.body.style.cursor = '';
      if (this.dragMoveHandler) document.removeEventListener('mousemove', this.dragMoveHandler);
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    };
    document.addEventListener('mousemove', this.dragMoveHandler);
    document.addEventListener('mouseup', this.dragStopHandler, { once: true });
  }
}
