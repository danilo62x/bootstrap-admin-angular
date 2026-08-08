import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .auth-bg { min-height: 100vh; background: linear-gradient(135deg, var(--color-brand-50), #fff 50%, var(--color-brand-100)); }
      :root.dark .auth-bg { background: linear-gradient(135deg, #101828, #1a2231 50%, #101828); }
      .auth-blob1 { top: -8rem; right: -8rem; height: 24rem; width: 24rem; background: rgba(194,214,255,.4); filter: blur(64px); }
      .auth-blob2 { bottom: -8rem; left: -8rem; height: 24rem; width: 24rem; background: rgba(254,240,199,.6); filter: blur(64px); }
      .err-code { font-size: 6rem; line-height: 1; }
      @media (min-width: 576px) { .err-code { font-size: 8rem; } }
      .rot-n90 { transform: rotate(-90deg); }
    `,
  ],
  template: `
    <div class="auth-bg position-relative d-flex align-items-center justify-content-center px-3">
      <div class="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style="z-index:-1">
        <div class="auth-blob1 position-absolute rounded-circle"></div>
        <div class="auth-blob2 position-absolute rounded-circle"></div>
      </div>

      <div class="w-100 text-center" style="max-width:32rem">
        <span class="err-code d-block fw-bold text-brand">404</span>

        <h1 class="mt-3 text-title-md fw-bold text-heading">Página não encontrada</h1>

        <p class="mx-auto mt-3 small text-muted-tx" style="max-width:28rem">
          A página que você está procurando não existe, foi removida ou mudou de endereço.
          Verifique o link ou volte para um lugar seguro.
        </p>

        <div class="mt-4 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3">
          <a routerLink="/" class="btn btn-brand d-inline-flex w-100 w-sm-auto align-items-center justify-content-center gap-2 px-4 focus-ring" style="height:2.75rem">
            <app-icon name="arrow-up" [size]="18" class="rot-n90" />
            Voltar ao início
          </a>
          <a routerLink="/dashboard" class="surface-card d-inline-flex w-100 w-sm-auto align-items-center justify-content-center gap-2 rounded-3 border border-themed px-4 small fw-medium text-body text-decoration-none focus-ring" style="height:2.75rem">
            <app-icon name="dashboard" [size]="18" />
            Ir para o dashboard
          </a>
        </div>
      </div>
    </div>
  `,
})
export class NotFoundPageComponent implements OnInit {
  private ui = inject(UiService);

  ngOnInit() {
    this.ui.setPageTitle('Não encontrado');
  }
}
