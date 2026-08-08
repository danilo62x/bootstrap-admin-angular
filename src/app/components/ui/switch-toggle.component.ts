import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .sw { border: 0; padding: 0; transition: background-color .15s; }
      .sw-md { height: 1.5rem; width: 2.75rem; }
      .sw-sm { height: 1.25rem; width: 2.25rem; }
      .sw-knob { transition: transform .15s; }
      .sw-knob-md { height: 1.25rem; width: 1.25rem; transform: translateX(.25rem); }
      .sw-knob-sm { height: 1rem; width: 1rem; transform: translateX(.25rem); }
      .sw-on .sw-knob-md { transform: translateX(1.25rem); }
      .sw-on .sw-knob-sm { transform: translateX(1rem); }
    `,
  ],
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="checked"
      [disabled]="disabled"
      (click)="toggle()"
      class="sw position-relative d-inline-flex flex-shrink-0 align-items-center rounded-pill"
      [class]="(size === 'sm' ? 'sw-sm ' : 'sw-md ')
        + (checked ? 'bg-brand sw-on ' : 'bg-secondary-subtle ')
        + (disabled ? 'opacity-50' : '')"
      [style.cursor]="disabled ? 'not-allowed' : 'pointer'"
    >
      <span
        class="sw-knob d-inline-block rounded-circle bg-white shadow-theme-sm"
        [class]="(size === 'sm' ? 'sw-knob-sm' : 'sw-knob-md')"
      ></span>
    </button>
  `,
})
export class SwitchComponent {
  @Input() checked = false;
  @Input() size: 'sm' | 'md' = 'md';
  @Input() disabled = false;
  @Output() checkedChange = new EventEmitter<boolean>();

  toggle() {
    if (this.disabled) return;
    this.checkedChange.emit(!this.checked);
  }
}
