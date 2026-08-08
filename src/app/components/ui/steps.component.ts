import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IconComponent } from './icon-base.component';

export interface Step {
  label: string;
  description?: string;
}

@Component({
  selector: 'app-steps',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .step-dot { height: 2.5rem; width: 2.5rem; border: 2px solid var(--tx-border); background: var(--tx-card-bg); color: var(--tx-text-muted); }
      .step-dot.done { border-color: var(--color-brand-500); background: var(--color-brand-500); color: #fff; }
      .step-dot.active { border-color: var(--color-brand-500); background: var(--color-brand-50); color: var(--color-brand-600); }
      .step-line { height: 2px; background: var(--color-gray-200, #e4e7ec); }
      .step-line.done { background: var(--color-brand-500); }
    `,
  ],
  template: `
    <ol class="d-flex w-100 align-items-start list-unstyled mb-0">
      @for (s of steps(); track s.label; let i = $index, last = $last) {
        @let n = i + 1;
        @let done = n < current();
        @let active = n === current();
        <li class="d-flex align-items-start" [class.flex-grow-1]="!last">
          <div class="d-flex flex-column align-items-center">
            <button
              type="button"
              [disabled]="!clickable()"
              (click)="onChange.emit(n)"
              class="step-dot d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle small fw-semibold"
              [class]="(done ? 'done ' : active ? 'active ' : '')"
              [style.cursor]="clickable() ? 'pointer' : 'default'"
            >
              @if (done) {
                <app-icon name="check" [size]="18" [strokeWidth]="2.5" />
              } @else {
                {{ n }}
              }
            </button>
            <div class="mt-2 text-center" style="max-width:8rem">
              <p class="small fw-medium mb-0" [class]="active || done ? 'text-heading' : 'text-muted-tx'">{{ s.label }}</p>
              @if (s.description) { <p class="mt-1 text-muted-tx mb-0" style="font-size:11px">{{ s.description }}</p> }
            </div>
          </div>
          @if (!last) {
            <div class="step-line mt-4 flex-grow-1 rounded-pill" [class.done]="done"></div>
          }
        </li>
      }
    </ol>
  `,
})
export class StepsComponent {
  steps = input.required<Step[]>();
  /** 1-based index of the current step */
  current = input.required<number>();
  onChange = output<number>();

  /** Whether step buttons are interactive (mirrors React's `!!onChange`) */
  clickable = input(true);
}
