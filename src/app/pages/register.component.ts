import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';

function matchPassword(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirm = control.get('confirmPassword');
  if (!confirm) return null;
  if (confirm.value && password !== confirm.value) {
    confirm.setErrors({ ...(confirm.errors ?? {}), mismatch: true });
    return { mismatch: true };
  }
  if (confirm.errors) {
    const { mismatch, ...rest } = confirm.errors;
    confirm.setErrors(Object.keys(rest).length ? rest : null);
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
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
            <span class="fs-2 fw-bold">A</span>
          </span>
          <h1 class="mt-4 text-title-sm fw-bold text-heading">Criar conta</h1>
          <p class="mt-2 small text-muted-tx">Preencha os dados para começar</p>
        </div>

        <div class="surface-card rounded-4 border border-themed p-4 shadow-theme-lg">
          <form [formGroup]="form" (ngSubmit)="handleSubmit()" class="d-flex flex-column gap-4">
            <div>
              <label class="mb-2 d-block small fw-medium text-heading" for="name">Nome</label>
              <input
                id="name"
                type="text"
                formControlName="name"
                autocomplete="name"
                placeholder="Seu nome completo"
                class="auth-input form-control focus-ring"
              />
              @if (invalid('name')) {
                <p class="mt-1 small text-danger mb-0">Informe seu nome</p>
              }
            </div>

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

            <div>
              <label class="mb-2 d-block small fw-medium text-heading" for="password">Senha</label>
              <input
                id="password"
                type="password"
                formControlName="password"
                autocomplete="new-password"
                placeholder="••••••••"
                class="auth-input form-control focus-ring"
              />
              @if (invalid('password')) {
                <p class="mt-1 small text-danger mb-0">
                  {{ form.get('password')?.hasError('required') ? 'Informe uma senha' : 'A senha deve ter ao menos 8 caracteres' }}
                </p>
              } @else {
                <p class="mt-1 small text-muted-tx mb-0">Mínimo de 8 caracteres</p>
              }
            </div>

            <div>
              <label class="mb-2 d-block small fw-medium text-heading" for="confirmPassword">Confirmar senha</label>
              <input
                id="confirmPassword"
                type="password"
                formControlName="confirmPassword"
                autocomplete="new-password"
                placeholder="••••••••"
                class="auth-input form-control focus-ring"
              />
              @if (invalid('confirmPassword')) {
                <p class="mt-1 small text-danger mb-0">
                  {{ form.get('confirmPassword')?.hasError('required') ? 'Confirme sua senha' : 'As senhas não conferem' }}
                </p>
              }
            </div>

            <div class="d-flex flex-column gap-1">
              <label class="d-flex align-items-start gap-2 small text-body mb-0">
                <input type="checkbox" formControlName="acceptTerms" class="form-check-input mt-1" />
                <span>Li e aceito os termos de uso e a política de privacidade</span>
              </label>
              @if (invalid('acceptTerms')) {
                <p class="small text-danger mb-0">Você precisa aceitar os termos</p>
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
                  Criando conta...
                </span>
              } @else {
                Criar conta
              }
            </button>
          </form>
        </div>

        <p class="mt-4 text-center small text-muted-tx">
          Já tem uma conta?
          <a routerLink="/login" class="fw-medium text-brand text-decoration-none">Entrar</a>
        </p>
      </div>
    </div>
  `,
})
export class RegisterPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private ui = inject(UiService);

  protected loading = signal(false);

  protected form = this.fb.group(
    {
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]],
    },
    { validators: matchPassword }
  );

  ngOnInit() {
    this.ui.setPageTitle('Criar conta');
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
    this.ui.notifySuccess('Conta criada com sucesso! Faça login para continuar.');
    this.router.navigateByUrl('/login');
  }
}
