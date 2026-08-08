import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ui.showCookieBanner()) {
      <div class="position-fixed bottom-0 start-50 translate-middle-x mb-4 mx-auto d-flex flex-column flex-sm-row align-items-sm-center gap-3 rounded-4 border border-themed surface-card p-4 shadow-theme-lg" style="z-index:1050;max-width:42rem;width:calc(100% - 2rem)">
        <div class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-3 bg-warning-subtle text-warning" style="height:3rem;width:3rem">
          <app-icon name="cookie" [size]="26" />
        </div>
        <div class="flex-grow-1">
          <p class="small fw-semibold text-heading mb-0">Usamos cookies</p>
          <p class="mt-1 text-muted-tx mb-0" style="font-size:.75rem;line-height:1.5">
            Utilizamos cookies para melhorar sua experiência, personalizar conteúdo e analisar o tráfego.
            Ao continuar navegando, você concorda com a nossa
            <a href="#" class="fw-medium text-brand text-decoration-none" (click)="onPolicy($event)">Política de Privacidade</a>.
          </p>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button type="button" class="btn btn-sm btn-outline-secondary" (click)="ui.declineCookies()">
            Recusar
          </button>
          <button type="button" class="btn btn-sm btn-brand d-inline-flex align-items-center gap-2" (click)="ui.acceptCookies()">
            <app-icon name="check" [size]="14" [strokeWidth]="2.5" /> Aceitar
          </button>
          <button type="button" (click)="ui.closeCookieBanner()" class="btn btn-link p-0 ms-1 text-muted-tx" aria-label="Fechar">
            <app-icon name="x" [size]="18" />
          </button>
        </div>
      </div>
    }
  `,
})
export class CookieBannerComponent implements OnInit {
  protected ui = inject(UiService);

  ngOnInit() {
    if (!this.ui.cookiesAccepted()) this.ui.openCookieBanner();
  }

  onPolicy(e: Event) {
    e.preventDefault();
    this.ui.notify('Abrindo política de privacidade...', 'info');
  }
}
