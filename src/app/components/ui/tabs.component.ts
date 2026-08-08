import { ChangeDetectionStrategy, Component, TemplateRef, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from './icon-base.component';

export interface TabItem {
  label: string;
  icon?: string;
  content: TemplateRef<unknown>;
}

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .tab-btn { background: transparent; border: 0; border-bottom: 2px solid transparent; margin-bottom: -1px; }
      .tab-btn.active { border-bottom-color: var(--color-brand-500); color: var(--color-brand-600); }
    `,
  ],
  template: `
    <div>
      <div class="d-flex gap-1 overflow-x-auto border-bottom border-themed no-scrollbar" role="tablist">
        @for (t of tabs(); track t.label; let i = $index) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="value() === i"
            (click)="onChange.emit(i)"
            class="tab-btn d-inline-flex align-items-center gap-2 text-nowrap px-3 py-2 small fw-medium"
            [class]="value() === i ? 'active' : 'text-muted-tx'"
          >
            @if (t.icon) { <app-icon [name]="t.icon" [size]="16" /> }
            {{ t.label }}
          </button>
        }
      </div>
      <div class="pt-4 small text-body" role="tabpanel">
        @if (tabs()[value()]; as active) {
          <ng-container [ngTemplateOutlet]="active.content" />
        }
      </div>
    </div>
  `,
})
export class TabsComponent {
  tabs = input.required<TabItem[]>();
  value = input.required<number>();
  onChange = output<number>();
}
