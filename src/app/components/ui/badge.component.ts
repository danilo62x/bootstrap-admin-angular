import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconComponent } from './icon-base.component';

type Color = 'brand' | 'success' | 'warning' | 'error' | 'gray';
type Variant = 'soft' | 'solid';

const SOFT: Record<Color, string> = {
  brand: 'bg-brand-subtle text-brand',
  success: 'bg-success-subtle text-success-emphasis',
  warning: 'bg-warning-subtle text-warning-emphasis',
  error: 'bg-danger-subtle text-danger-emphasis',
  gray: 'bg-secondary-subtle text-secondary-emphasis',
};

const SOLID: Record<Color, string> = {
  brand: 'bg-brand text-white',
  success: 'bg-success text-white',
  warning: 'bg-warning text-white',
  error: 'bg-danger text-white',
  gray: 'bg-secondary text-white',
};

const DOT: Record<Color, string> = {
  brand: 'bg-brand',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-danger',
  gray: 'bg-secondary',
};

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="d-inline-flex align-items-center gap-1 rounded-pill px-2 py-1 small fw-medium" [class]="styles()">
      @if (dot()) {
        <span class="rounded-circle" style="height:.375rem;width:.375rem" [class]="variant() === 'solid' ? 'bg-white' : dotClass()"></span>
      }
      @if (icon()) { <app-icon [name]="icon()!" [size]="12" [strokeWidth]="2.2" /> }
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {
  color = input<Color>('brand');
  variant = input<Variant>('soft');
  icon = input<string>();
  /** Show a leading status dot */
  dot = input(false);

  protected styles = computed(() => (this.variant() === 'solid' ? SOLID[this.color()] : SOFT[this.color()]));
  protected dotClass = computed(() => DOT[this.color()]);
}
