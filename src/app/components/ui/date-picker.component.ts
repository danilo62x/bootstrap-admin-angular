import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import flatpickr from 'flatpickr';
import { Portuguese } from 'flatpickr/dist/l10n/pt';
import type { Instance } from 'flatpickr/dist/types/instance';
import { IconComponent } from './icon-base.component';
import { UiService } from '@app/core/services/ui.service';

/**
 * Date / date-time picker wrapping flatpickr, themed to the template.
 */
@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .dp-icon { top: 50%; left: .75rem; z-index: 10; transform: translateY(-50%); pointer-events: none; }
      .dp-input { padding: .625rem .75rem .625rem 2.25rem; background: transparent; }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-1">
      @if (label()) {
        <label class="d-block small fw-medium text-heading">{{ label() }}</label>
      }
      <div class="position-relative">
        <span class="dp-icon position-absolute text-muted-tx">
          <app-icon name="dashboard" [size]="16" />
        </span>
        <input
          #input
          type="text"
          [placeholder]="placeholder()"
          class="dp-input focus-ring form-control"
        />
      </div>
    </div>
  `,
})
export class DatePickerComponent implements AfterViewInit, OnDestroy {
  private ui = inject(UiService);

  readonly label = input<string>();
  readonly placeholder = input('Selecione uma data');
  readonly showTime = input(false);
  readonly valueChange = output<Date | null>();

  private inputRef = viewChild.required<ElementRef<HTMLInputElement>>('input');
  private fp?: Instance;

  constructor() {
    effect(() => {
      // re-theme calendar on dark-mode change
      const dark = this.ui.darkMode();
      this.fp?.calendarContainer?.classList.toggle('flatpickr-dark', dark);
    });
  }

  ngAfterViewInit(): void {
    this.fp = flatpickr(this.inputRef().nativeElement, {
      enableTime: this.showTime(),
      dateFormat: this.showTime() ? 'd/m/Y H:i' : 'd/m/Y',
      locale: Portuguese,
      onChange: (dates) => this.valueChange.emit(dates[0] ?? null),
    });
  }

  ngOnDestroy(): void {
    this.fp?.destroy();
  }
}
