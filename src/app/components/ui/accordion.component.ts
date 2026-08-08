import { ChangeDetectionStrategy, Component, OnInit, TemplateRef, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from './icon-base.component';

export interface AccordionItem {
  title: string;
  icon?: string;
  content: TemplateRef<unknown> | string;
}

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .acc-divide > div + div { border-top: 1px solid var(--tx-border); }
      .acc-head { background: transparent; border: 0; }
      .acc-head:hover { background: var(--tx-border-subtle); }
      .acc-grid { display: grid; transition: grid-template-rows .3s ease-in-out; }
      .acc-chev { transition: transform .3s; }
      .acc-chev.open { transform: rotate(180deg); }
    `,
  ],
  template: `
    <div class="acc-divide overflow-hidden rounded-3 border border-themed surface-card">
      @for (item of items(); track item.title; let i = $index) {
        @let isOpen = open().includes(i);
        <div>
          <button
            type="button"
            [attr.aria-expanded]="isOpen"
            (click)="toggle(i)"
            class="acc-head d-flex w-100 align-items-center justify-content-between gap-3 px-3 py-3 text-start small fw-medium text-heading"
          >
            <span class="d-flex align-items-center gap-2">
              @if (item.icon) { <app-icon [name]="item.icon" [size]="18" class="text-muted-tx" /> }
              {{ item.title }}
            </span>
            <app-icon name="chevron-down" [size]="18" class="text-muted-tx acc-chev" [class.open]="isOpen" />
          </button>
          <div class="acc-grid" [style.gridTemplateRows]="isOpen ? '1fr' : '0fr'">
            <div class="overflow-hidden">
              <div class="px-3 pb-3 small text-body">
                @if (isTemplate(item.content)) {
                  <ng-container [ngTemplateOutlet]="item.content" />
                } @else {
                  {{ item.content }}
                }
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AccordionComponent implements OnInit {
  items = input.required<AccordionItem[]>();
  multiple = input(false);
  /** Indexes initially open */
  defaultOpen = input<number[]>([]);

  protected open = signal<number[]>([]);

  ngOnInit() {
    this.open.set(this.defaultOpen());
  }

  protected isTemplate(c: TemplateRef<unknown> | string): c is TemplateRef<unknown> {
    return c instanceof TemplateRef;
  }

  toggle(idx: number) {
    this.open.update((prev) => {
      const isOpen = prev.includes(idx);
      if (this.multiple()) {
        return isOpen ? prev.filter((i) => i !== idx) : [...prev, idx];
      }
      return isOpen ? [] : [idx];
    });
  }
}
