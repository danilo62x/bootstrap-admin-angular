import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="surface-card rounded-4 border border-themed shadow-theme-sm">
      @if (title || hasHeaderSlot) {
        <header class="d-flex align-items-center justify-content-between gap-3 border-bottom border-themed px-4 py-3 px-md-4">
          <div class="d-flex align-items-center gap-3">
            @if (icon) {
              <span class="d-inline-flex align-items-center justify-content-center rounded-3 bg-brand-subtle text-brand" style="height:2.25rem;width:2.25rem">
                <app-icon [name]="icon" [size]="18" />
              </span>
            }
            <div>
              @if (title) { <h3 class="fs-6 fw-semibold text-heading mb-0">{{ title }}</h3> }
              @if (subtitle) { <p class="mt-1 small text-muted-tx mb-0">{{ subtitle }}</p> }
            </div>
          </div>
          <ng-content select="[card-toolbar]" />
        </header>
      }
      <div [class]="bodyClass">
        <ng-content />
      </div>
      <ng-content select="[card-footer]" />
    </section>
  `,
})
export class CardComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() icon?: string;
  @Input() bodyClass = 'p-4';
  @Input() hasHeaderSlot = false;
}
