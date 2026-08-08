import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .auth-bg { min-height: 100vh; background: linear-gradient(135deg, var(--color-brand-50), #fff 50%, var(--color-brand-100)); }
      :root.dark .auth-bg { background: linear-gradient(135deg, #101828, #1a2231 50%, #101828); }
      .auth-blob1 { top: -8rem; right: -8rem; height: 24rem; width: 24rem; background: rgba(194,214,255,.4); filter: blur(64px); }
      .auth-blob2 { bottom: -8rem; left: -8rem; height: 24rem; width: 24rem; background: rgba(254,240,199,.6); filter: blur(64px); }
      .cs-input { background: var(--tx-card-bg); }
      .cs-icon { left: .75rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
    `,
  ],
  template: `
    <div class="auth-bg position-relative d-flex align-items-center justify-content-center px-3">
      <div class="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style="z-index:-1">
        <div class="auth-blob1 position-absolute rounded-circle"></div>
        <div class="auth-blob2 position-absolute rounded-circle"></div>
      </div>

      <div class="w-100 text-center" style="max-width:36rem">
        <span class="mx-auto d-flex align-items-center justify-content-center rounded-4 bg-brand text-white shadow-theme-md" style="height:5rem;width:5rem">
          <app-icon name="rocket" [size]="40" />
        </span>

        <h1 class="mt-4 text-title-md fw-bold text-heading">Em breve</h1>

        <p class="mx-auto mt-3 small text-muted-tx" style="max-width:28rem">
          Estamos preparando algo incrível para você. Inscreva-se abaixo e seja o primeiro a saber
          quando lançarmos.
        </p>

        <div class="mt-4 row g-3">
          @for (unit of units(); track unit.label) {
            <div class="col-3">
              <div class="surface-card d-flex flex-column align-items-center rounded-4 border border-themed px-2 py-3 shadow-theme-sm">
                <span class="text-title-sm fw-bold text-heading" style="font-variant-numeric:tabular-nums">
                  {{ pad(unit.value) }}
                </span>
                <span class="mt-1 small fw-medium text-uppercase text-muted-tx">{{ unit.label }}</span>
              </div>
            </div>
          }
        </div>

        <form (ngSubmit)="handleSubscribe()" class="mx-auto mt-4 d-flex w-100 flex-column flex-sm-row gap-3" style="max-width:28rem">
          <div class="position-relative flex-grow-1">
            <span class="cs-icon position-absolute text-muted-tx">
              <app-icon name="mail" [size]="18" />
            </span>
            <input
              type="email"
              required
              [(ngModel)]="email"
              name="email"
              placeholder="seu@email.com"
              class="cs-input form-control focus-ring"
              style="padding-left:2.5rem;height:2.75rem"
            />
          </div>
          <button type="submit" class="btn btn-brand d-inline-flex align-items-center justify-content-center gap-2 px-4 focus-ring" style="height:2.75rem">
            <app-icon name="bell" [size]="18" />
            Avise-me
          </button>
        </form>
      </div>
    </div>
  `,
})
export class ComingSoonPageComponent implements OnInit, OnDestroy {
  private ui = inject(UiService);

  // Alvo fixo: ~30 dias a partir do carregamento do componente.
  private readonly target = Date.now() + 30 * 24 * 60 * 60 * 1000;

  protected email = '';
  protected timeLeft = signal<TimeLeft>(getTimeLeft(this.target));

  protected units = computed(() => {
    const t = this.timeLeft();
    return [
      { label: 'Dias', value: t.days },
      { label: 'Horas', value: t.hours },
      { label: 'Minutos', value: t.minutes },
      { label: 'Segundos', value: t.seconds },
    ];
  });

  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.ui.setPageTitle('Em breve');
    this.intervalId = setInterval(() => {
      this.timeLeft.set(getTimeLeft(this.target));
    }, 1000);
  }

  ngOnDestroy() {
    if (this.intervalId !== undefined) clearInterval(this.intervalId);
  }

  protected pad(value: number): string {
    return String(value).padStart(2, '0');
  }

  handleSubscribe() {
    this.ui.notifySuccess('Você será avisado!');
    this.email = '';
  }
}
