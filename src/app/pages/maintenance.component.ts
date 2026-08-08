import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

@Component({
  selector: 'app-maintenance',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .auth-bg { min-height: 100vh; background: linear-gradient(135deg, var(--color-brand-50), #fff 50%, var(--color-brand-100)); }
      :root.dark .auth-bg { background: linear-gradient(135deg, #101828, #1a2231 50%, #101828); }
      .auth-blob1 { top: -8rem; right: -8rem; height: 24rem; width: 24rem; background: rgba(194,214,255,.4); filter: blur(64px); }
      .auth-blob2 { bottom: -8rem; left: -8rem; height: 24rem; width: 24rem; background: rgba(254,240,199,.6); filter: blur(64px); }
      .pulse { animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite; }
      @keyframes pulse { 50% { opacity: .5; } }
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
        <span class="mx-auto d-flex align-items-center justify-content-center rounded-4 bg-brand text-white shadow-theme-md" style="height:5rem;width:5rem">
          <app-icon name="settings" [size]="40" />
        </span>

        <h1 class="mt-4 text-title-md fw-bold text-heading">Estamos em manutenção</h1>

        <p class="mx-auto mt-3 small text-muted-tx" style="max-width:28rem">
          Nosso sistema está passando por uma atualização programada para melhorar sua experiência.
          Voltaremos em instantes. Agradecemos a sua paciência.
        </p>

        <div class="mt-4 d-inline-flex align-items-center gap-2 rounded-pill border border-themed surface-card px-4 py-2 small fw-medium text-body shadow-theme-sm">
          <span class="pulse rounded-circle bg-warning" style="height:.5rem;width:.5rem"></span>
          Tempo estimado: aproximadamente 2 horas
        </div>

        <div class="mt-4">
          <a routerLink="/" class="btn btn-brand d-inline-flex align-items-center gap-2 px-4 focus-ring" style="height:2.75rem">
            <app-icon name="arrow-up" [size]="18" class="rot-n90" />
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  `,
})
export class MaintenancePageComponent implements OnInit {
  private ui = inject(UiService);

  ngOnInit() {
    this.ui.setPageTitle('Em manutenção');
  }
}
