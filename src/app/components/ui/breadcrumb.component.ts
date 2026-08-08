import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from './icon-base.component';

export interface Crumb {
  label: string;
  href?: string;
  icon?: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Breadcrumb">
      <ol class="d-flex flex-wrap align-items-center gap-2 small list-unstyled mb-0">
        @for (item of items(); track item.label; let i = $index, last = $last) {
          <li class="d-flex align-items-center gap-2">
            @if (item.href && !last) {
              <a [href]="item.href" class="d-inline-flex align-items-center gap-2 text-muted-tx text-decoration-none">
                @if (item.icon) { <app-icon [name]="item.icon" [size]="15" /> }
                {{ item.label }}
              </a>
            } @else {
              <span
                [attr.aria-current]="last ? 'page' : null"
                class="d-inline-flex align-items-center gap-2"
                [class]="last ? 'fw-medium text-heading' : 'text-muted-tx'"
              >
                @if (item.icon) { <app-icon [name]="item.icon" [size]="15" /> }
                {{ item.label }}
              </span>
            }
            @if (!last) { <app-icon name="chevron-right" [size]="14" class="text-muted-tx" /> }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class BreadcrumbComponent {
  items = input.required<Crumb[]>();
}
