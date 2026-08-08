import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type Variant = 'line' | 'circle' | 'rect';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .sk { background: var(--color-gray-200, #e4e7ec); }
      :root.dark .sk { background: #344054; }
      .sk-pulse { animation: sk-pulse 1.5s cubic-bezier(.4,0,.6,1) infinite; }
      @keyframes sk-pulse { 0%,100% { opacity: 1; } 50% { opacity: .5; } }
      .sk-def-circle { height: 2.5rem; width: 2.5rem; }
      .sk-def-rect { height: 6rem; width: 100%; }
      .sk-def-line { height: .875rem; width: 100%; }
    `,
  ],
  template: `
    <div
      class="sk sk-pulse"
      [class]="shape() + ' ' + (hasDims() ? '' : defaults()) + ' ' + className()"
      [style.width]="widthStyle()"
      [style.height]="heightStyle()"
    ></div>
  `,
})
export class SkeletonComponent {
  variant = input<Variant>('line');
  width = input<string | number>();
  height = input<string | number>();
  className = input('');

  protected shape = computed(() =>
    this.variant() === 'circle' ? 'rounded-circle' : this.variant() === 'rect' ? 'rounded-3' : 'rounded-2',
  );

  protected defaults = computed(() =>
    this.variant() === 'circle' ? 'sk-def-circle' : this.variant() === 'rect' ? 'sk-def-rect' : 'sk-def-line',
  );

  protected hasDims = computed(() => this.width() != null || this.height() != null);

  protected widthStyle = computed(() => {
    const w = this.width();
    if (w == null) return null;
    return typeof w === 'number' ? `${w}px` : w;
  });

  protected heightStyle = computed(() => {
    const h = this.height();
    if (h == null) return null;
    return typeof h === 'number' ? `${h}px` : h;
  });
}
