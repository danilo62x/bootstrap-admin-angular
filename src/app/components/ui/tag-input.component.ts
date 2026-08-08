import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-tag-input',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .tag-box { min-height: 2.75rem; background: var(--tx-card-bg); transition: all .15s; }
      .tag-box:focus-within { border-color: var(--color-brand-300) !important; box-shadow: 0 0 0 4px rgba(70,95,255,.12); }
      .tag-chip-btn { background: transparent; border: 0; }
      .tag-input { background: transparent; border: 0; outline: none; height: 1.75rem; min-width: 6rem; }
    `,
  ],
  template: `
    <div class="tag-box d-flex flex-wrap align-items-center gap-1 rounded-3 border border-themed px-2 py-1">
      @for (t of value(); track t) {
        <span class="d-inline-flex align-items-center gap-1 rounded-2 bg-brand-subtle py-1 ps-2 pe-1 small fw-medium text-brand">
          {{ t }}
          <button type="button" [attr.aria-label]="'Remover ' + t" (click)="removeTag(t)" class="tag-chip-btn rounded p-1 text-brand">
            <app-icon name="x" [size]="12" [strokeWidth]="2.5" />
          </button>
        </span>
      }
      <input
        [value]="text()"
        [placeholder]="value().length === 0 ? placeholder() : ''"
        (input)="text.set($any($event.target).value)"
        (keydown)="handleKey($event)"
        (blur)="addTag(text())"
        class="tag-input flex-grow-1 px-1 small text-body"
      />
    </div>
  `,
})
export class TagInputComponent {
  value = input.required<string[]>();
  placeholder = input('Adicionar…');
  /** max number of tags allowed */
  max = input<number>();
  onChange = output<string[]>();

  protected text = signal('');

  addTag(raw: string) {
    const t = raw.trim();
    if (!t || this.value().includes(t)) return;
    const max = this.max();
    if (max != null && this.value().length >= max) return;
    this.onChange.emit([...this.value(), t]);
    this.text.set('');
  }

  removeTag(t: string) {
    this.onChange.emit(this.value().filter((v) => v !== t));
  }

  handleKey(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      this.addTag(this.text());
    } else if (e.key === 'Backspace' && this.text() === '' && this.value().length > 0) {
      this.removeTag(this.value()[this.value().length - 1]);
    }
  }
}
