import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-rate',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .rate-btn { background: transparent; border: 0; padding: 0; transition: transform .15s; }
      .rate-btn:not(:disabled):hover { transform: scale(1.1); }
      .rate-filled { fill: var(--color-warning-500); color: var(--color-warning-500); }
      .rate-empty { fill: transparent; color: var(--color-gray-300, #d0d5dd); }
      :root.dark .rate-empty { color: #475467; }
    `,
  ],
  template: `
    <div class="d-inline-flex align-items-center gap-1" role="radiogroup">
      @for (n of stars(); track n) {
        @let filled = n <= display();
        <button
          type="button"
          [disabled]="readonly()"
          [attr.aria-label]="n + ' de ' + max()"
          (click)="onClick(n)"
          (mouseenter)="onEnter(n)"
          (mouseleave)="onLeave()"
          class="rate-btn"
          [style.cursor]="readonly() ? 'default' : 'pointer'"
        >
          <app-icon name="star" [size]="size()" [class]="filled ? 'rate-filled' : 'rate-empty'" />
        </button>
      }
    </div>
  `,
})
export class RateComponent {
  value = input.required<number>();
  max = input(5);
  size = input(24);
  readonly = input(false);
  onChange = output<number>();

  protected hover = signal(0);
  protected display = computed(() => this.hover() || this.value());
  protected stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));

  onClick(n: number) {
    if (!this.readonly()) this.onChange.emit(n);
  }

  onEnter(n: number) {
    if (!this.readonly()) this.hover.set(n);
  }

  onLeave() {
    if (!this.readonly()) this.hover.set(0);
  }
}
