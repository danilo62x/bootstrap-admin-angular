import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface StrengthInfo {
  label: string;
  color: string;
  text: string;
}

const STRENGTH: StrengthInfo[] = [
  { label: 'Muito fraca', color: 'bg-danger', text: 'text-danger' },
  { label: 'Fraca', color: 'bg-danger', text: 'text-danger' },
  { label: 'Razoável', color: 'bg-warning', text: 'text-warning' },
  { label: 'Boa', color: 'bg-success', text: 'text-success' },
  { label: 'Forte', color: 'bg-success', text: 'text-success' },
];

function passwordScore(pw: string): number {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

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
  selector: 'app-reset-password',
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
      .pw-meter { height: .375rem; background: var(--color-gray-200, #e4e7ec); }
      :root.dark .pw-meter { background: #344054; }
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
          <h1 class="mt-4 text-title-sm fw-bold text-heading">Redefinir senha</h1>
          <p class="mt-2 text-center small text-muted-tx">Defina uma nova senha para sua conta.</p>
        </div>

        <div class="surface-card rounded-4 border border-themed p-4 shadow-theme-lg">
          @if (!token) {
            <div class="mb-4 rounded-3 bg-warning-subtle px-4 py-2 text-center small text-warning">
              Link inválido ou expirado. Solicite um novo link de redefinição.
            </div>
          }
          <form [formGroup]="form" (ngSubmit)="handleSubmit()" class="d-flex flex-column gap-4">
            <div>
              <label class="mb-2 d-block small fw-medium text-heading" for="password">Nova senha</label>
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
                <p class="mt-1 small text-muted-tx mb-0">Use 8+ caracteres, com letras, números e símbolos</p>
              }
            </div>

            @if (password()) {
              <div class="d-flex flex-column gap-1">
                <div class="d-flex gap-1">
                  @for (i of [0, 1, 2, 3]; track i) {
                    <span class="pw-meter flex-grow-1 rounded-pill" [class]="i < score() ? strength().color : ''"></span>
                  }
                </div>
                <p class="small fw-medium mb-0" [class]="strength().text">Força da senha: {{ strength().label }}</p>
              </div>
            }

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

            <button
              type="submit"
              [disabled]="loading()"
              class="btn btn-brand d-flex w-100 align-items-center justify-content-center focus-ring"
              style="height:2.75rem"
            >
              @if (loading()) {
                <span class="d-flex align-items-center gap-2">
                  <span class="spin rounded-circle border border-2 border-white border-top-0" style="height:1rem;width:1rem;opacity:.7"></span>
                  Salvando...
                </span>
              } @else {
                Redefinir senha
              }
            </button>
          </form>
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
export class ResetPasswordPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private ui = inject(UiService);

  protected token = this.route.snapshot.queryParamMap.get('token') ?? '';
  protected loading = signal(false);

  protected form = this.fb.group(
    {
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: matchPassword }
  );

  protected password = toSignal(this.form.get('password')!.valueChanges, { initialValue: '' });
  protected score = computed(() => passwordScore(this.password() ?? ''));
  protected strength = computed(() => STRENGTH[this.score()]);

  ngOnInit() {
    this.ui.setPageTitle('Redefinir senha');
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
    this.ui.notifySuccess('Senha redefinida com sucesso! Faça login com a nova senha.');
    this.router.navigateByUrl('/login');
  }
}
