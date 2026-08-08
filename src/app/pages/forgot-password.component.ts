import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .auth-bg { min-height: 100vh; background: linear-gradient(135deg, var(--color-brand-50), #fff 50%, var(--color-brand-100)); }
      :root.dark .auth-bg { background: linear-gradient(135deg, #101828, #1a2231 50%, #101828); }
      .auth-blob1 { top: -8rem; right: -8rem; height: 24rem; width: 24rem; background: rgba(194,214,255,.4); filter: blur(64px); }
      .auth-blob2 { bottom: -8rem; left: -8rem; height: 24rem; width: 24rem; background: rgba(254,240,199,.6); filter: blur(64px); }
      .auth-input { background: var(--tx-border-subtle); }
      .spin { animation: spin 1s linear infinite; }
      @keyframes spin { to { transform: rotate(360deg); } }
    `,
  ],
  template: `
    <div class="auth-bg position-relative d-flex align-items-center justify-content-center px-3 py-5">
      <div class="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style="z-index:-1">
        <div class="auth-blob1 position-absolute rounded-circle"></div>
        <div class="auth-blob2 position-absolute rounded-circle"></div>
      </div>

      <div class="w-100" style="max-width:28rem">
        <div class="mb-4 d-flex flex-column align-items-center">
          <span class="d-flex align-items-center justify-content-center rounded-4 bg-brand text-white shadow-theme-md" style="height:3.5rem;width:3.5rem">
            <app-icon name="lock" [size]="26" />
          </span>
          <h1 class="mt-4 text-title-sm fw-bold text-heading">Esqueceu a senha</h1>
          <p class="mt-2 text-center small text-muted-tx">
            Informe seu e-mail e enviaremos um link para redefinir sua senha.
          </p>
        </div>

        <div class="surface-card rounded-4 border border-themed p-4 shadow-theme-lg">
          @if (sentTo()) {
            <div class="d-flex flex-column align-items-center text-center">
              <span class="d-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success" style="height:3.5rem;width:3.5rem">
                <app-icon name="check" [size]="28" />
              </span>
              <h2 class="mt-3 fs-6 fw-semibold text-heading">Link enviado para seu e-mail</h2>
              <p class="mt-2 small text-muted-tx">
                Enviamos um link de redefinição para
                <span class="fw-medium text-body">{{ sentTo() }}</span>. Verifique sua caixa de entrada e o spam.
              </p>
              <div class="mt-3 w-100 rounded-3 border border-dashed border-themed p-3 small text-muted-tx" style="background:var(--tx-border-subtle)">
                Não recebeu?
                <button type="button" (click)="sentTo.set(null)" class="btn btn-link p-0 fw-medium text-brand">
                  Tentar outro e-mail
                </button>
              </div>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="handleSubmit()" class="d-flex flex-column gap-4">
              <div>
                <label class="mb-2 d-block small fw-medium text-heading" for="email">Email</label>
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  autocomplete="email"
                  placeholder="seu@email.com"
                  class="auth-input form-control focus-ring"
                />
                @if (invalid('email')) {
                  <p class="mt-1 small text-danger mb-0">
                    {{ form.get('email')?.hasError('required') ? 'Informe seu e-mail' : 'E-mail inválido' }}
                  </p>
                }
              </div>
              <button
                type="submit"
                [disabled]="loading()"
                class="btn btn-brand d-flex w-100 align-items-center justify-content-center focus-ring"
                style="height:2.75rem"
              >
                @if (loading()) {
                  <span class="d-flex align-items-center gap-2">
                    <span class="spin rounded-circle border border-2 border-white border-top-0" style="height:1rem;width:1rem;opacity:.7"></span>
                    Enviando...
                  </span>
                } @else {
                  Enviar link de redefinição
                }
              </button>
            </form>
          }
        </div>

        <p class="mt-4 text-center small text-muted-tx">
          <a routerLink="/login" class="fw-medium text-brand text-decoration-none">
            Voltar — Entrar
          </a>
        </p>
      </div>
    </div>
  `,
})
export class ForgotPasswordPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private ui = inject(UiService);

  protected loading = signal(false);
  protected sentTo = signal<string | null>(null);

  protected form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  ngOnInit() {
    this.ui.setPageTitle('Esqueceu a senha');
  }

  protected invalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.touched && control.invalid;
  }

  async handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    await new Promise((r) => setTimeout(r, 700));
    this.loading.set(false);
    this.sentTo.set(this.form.value.email ?? '');
  }
}
