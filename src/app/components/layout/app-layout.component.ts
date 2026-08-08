import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { SidebarComponent } from './app-sidebar.component';
import { HeaderComponent } from './app-header.component';
import { FooterBarComponent } from './footer-bar.component';
import { ToastStackComponent } from '../ui/toast-stack.component';
import { CookieBannerComponent } from '../ui/cookie-banner.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, FooterBarComponent, ToastStackComponent, CookieBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.layout-backdrop { background: rgba(16,24,40,.5); z-index: 40; } .content-wrap { max-width: 90rem; }`],
  template: `
    <div class="d-flex overflow-hidden" style="height:100vh;background-color: var(--tx-body-bg)">
      <app-sidebar />

      @if (ui.sidebarMobileOpen()) {
        <div class="layout-backdrop position-fixed top-0 start-0 w-100 h-100 d-lg-none" (click)="ui.toggleSidebarMobile(false)"></div>
      }

      <div class="position-relative d-flex flex-fill flex-column overflow-y-auto" style="overflow-x:hidden">
        <app-header />
        <main class="flex-fill">
          <div class="content-wrap mx-auto p-3 p-md-4">
            <router-outlet />
          </div>
        </main>
        <app-footer />
      </div>

      <app-toast-stack />
      <app-cookie-banner />
    </div>
  `,
})
export class LayoutComponent {
  protected ui = inject(UiService);
}
