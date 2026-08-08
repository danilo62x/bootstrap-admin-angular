import { ChangeDetectionStrategy, Component, Input, computed, signal } from '@angular/core';
import { IconComponent } from './icon-base.component';

type Accent = 'brand' | 'success' | 'warning' | 'error' | 'info';

const BG_MAP: Record<Accent, string> = {
  brand: 'bg-brand-subtle',
  success: 'bg-success-subtle',
  warning: 'bg-warning-subtle',
  error: 'bg-danger-subtle',
  info: 'bg-info-subtle',
};

const COLOR_MAP: Record<Accent, string> = {
  brand: 'text-brand',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-danger',
  info: 'text-info',
};

@Component({
  selector: 'app-stats-card',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="rounded-4 border border-themed surface-card p-4 shadow-theme-sm">
      <div class="d-flex align-items-center justify-content-center rounded-3" style="height:3rem;width:3rem" [class]="iconBg()">
        <app-icon [name]="icon" [size]="22" [class]="iconColor()" />
      </div>
      <div class="mt-4 d-flex align-items-end justify-content-between">
        <div>
          <span class="small text-muted-tx">{{ title }}</span>
          <h4 class="mt-2 fw-bold text-heading fs-3 mb-0">{{ value }}</h4>
        </div>
        @if (trend) {
          <span
            class="d-inline-flex align-items-center gap-1 rounded-pill px-2 py-1 small fw-medium"
            [class]="trend === 'up'
              ? 'bg-success-subtle text-success'
              : 'bg-danger-subtle text-danger'"
          >
            <app-icon [name]="trend === 'up' ? 'arrow-up' : 'arrow-down'" [size]="12" [strokeWidth]="2.5" />
            {{ trendValue }}
          </span>
        }
      </div>
    </div>
  `,
})
export class StatsCardComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) value!: string | number;
  @Input({ required: true }) icon!: string;
  @Input() accent: Accent = 'brand';
  @Input() trend?: 'up' | 'down';
  @Input() trendValue?: string;

  readonly accentSignal = signal<Accent>('brand');

  iconBg = computed(() => BG_MAP[this.accent]);
  iconColor = computed(() => COLOR_MAP[this.accent]);
}
