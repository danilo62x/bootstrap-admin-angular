import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '@app/core/services/auth.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, IconComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .auth-bg { min-height: 100vh; background: linear-gradient(135deg, var(--color-brand-50), #fff 50%, var(--color-brand-100)); }
      :root.dark .auth-bg { background: linear-gradient(135deg, #101828, #1a2231 50%, #101828); }
      .auth-blob1 { top: -8rem; right: -8rem; height: 24rem; width: 24rem; background: rgba(194,214,255,.4); filter: blur(64px); }
      .auth-blob2 { bottom: -8rem; left: -8rem; height: 24rem; width: 24rem; background: rgba(254,240,199,.6); filter: blur(64px); }
      .auth-input { background: var(--tx-border-subtle); }
      .auth-icon { left: .75rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
      .auth-eye { right: .75rem; top: 50%; transform: translateY(-50%); }
      .spin { animation: spin 1s linear infinite; }
      @keyframes spin { to { transform: rotate(360deg); } }
    `,
  ],
  template: `
    <div class="auth-bg position-relative d-flex align-items-center justify-content-center px-3">
      <div class="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style="z-index:-1">
        <div class="auth-blob1 position-absolute rounded-circle"></div>
        <div class="auth-blob2 position-absolute rounded-circle"></div>
      </div>

      <div class="w-100" style="max-width:28rem">
        <div class="mb-4 d-flex flex-column align-items-center">
          <span class="d-flex align-items-center justify-content-center rounded-4 bg-brand text-white shadow-theme-md" style="height:3.5rem;width:3.5rem">
            <span class="fs-2 fw-bold">A</span>
          </span>
          <h1 class="mt-4 text-title-sm fw-bold text-heading">Bem-vindo de volta</h1>
          <p class="mt-2 small text-muted-tx">Faça login para acessar o painel</p>
        </div>

        <div class="surface-card rounded-4 border border-themed p-4 shadow-theme-md">
          <form (ngSubmit)="handleSubmit()" class="d-flex flex-column gap-4">
            <div>
              <label class="mb-2 d-block small fw-medium text-heading" for="email">Email</label>
              <div class="position-relative">
                <span class="auth-icon position-absolute text-muted-tx">
                  <app-icon name="mail" [size]="18" />
                </span>
                <input
                  id="email"
                  type="email"
                  required
                  [(ngModel)]="email"
                  name="email"
                  placeholder="seu@email.com"
                  class="auth-input form-control focus-ring"
                  style="padding-left:2.5rem"
                />
              </div>
            </div>

            <div>
              <label class="mb-2 d-block small fw-medium text-heading" for="password">Senha</label>
              <div class="position-relative">
                <span class="auth-icon position-absolute text-muted-tx">
                  <app-icon name="lock" [size]="18" />
                </span>
                <input
                  id="password"
                  [type]="showPassword() ? 'text' : 'password'"
                  required
                  [(ngModel)]="password"
                  name="password"
                  placeholder="••••••••"
                  class="auth-input form-control focus-ring"
                  style="padding-left:2.5rem;padding-right:2.5rem"
                />
                <button type="button" class="auth-eye position-absolute btn btn-link p-0 text-muted-tx" (click)="showPassword.set(!showPassword())">
                  <app-icon [name]="showPassword() ? 'eye-off' : 'eye'" [size]="18" />
                </button>
              </div>
            </div>

            <div class="d-flex align-items-center justify-content-between small">
              <label class="d-flex align-items-center gap-2 text-body mb-0">
                <input type="checkbox" [(ngModel)]="remember" name="remember" class="form-check-input mt-0" />
                Lembrar-me
              </label>
              <a routerLink="/forgot-password" class="fw-medium text-brand text-decoration-none">Esqueceu a senha?</a>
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
                  Entrando...
                </span>
              } @else {
                Entrar
              }
            </button>

            @if (error()) {
              <p class="rounded-3 bg-danger-subtle px-4 py-2 text-center small text-danger mb-0">{{ error() }}</p>
            }
          </form>

          <div class="mt-4 rounded-3 border border-dashed border-themed p-3 small text-muted-tx" style="background:var(--tx-border-subtle)">
            <p class="fw-medium text-body mb-0">Credenciais demo:</p>
            <p class="mb-0">admin&#64;template.com / admin123</p>
            <p class="mb-0">user&#64;template.com / user123</p>
          </div>
        </div>

        <p class="mt-4 text-center small text-muted-tx">
          Ainda não tem conta?
          <a routerLink="/register" class="fw-medium text-brand text-decoration-none">Criar conta</a>
        </p>
      </div>
    </div>
  `,
})
export class LoginPageComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  protected email = 'admin@template.com';
  protected password = 'admin123';
  protected remember = true;
  protected showPassword = signal(false);
  protected loading = signal(false);
  protected error = signal('');

  async handleSubmit() {
    this.error.set('');
    this.loading.set(true);
    const ok = await this.auth.login(this.email, this.password);
    this.loading.set(false);
    if (!ok) {
      this.error.set('Email ou senha incorretos');
      return;
    }
    const redirect = this.route.snapshot.queryParamMap.get('redirect') ?? '/dashboard';
    this.router.navigateByUrl(redirect);
  }
}
