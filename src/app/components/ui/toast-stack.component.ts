import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiService, type ToastType } from '@app/core/services/ui.service';
import { IconComponent } from './icon-base.component';

const BORDER: Record<ToastType, string> = {
  success: 'border-success',
  error: 'border-danger',
  warning: 'border-warning',
  info: 'border-info',
};

const ICON_NAME: Record<ToastType, string> = {
  success: 'check',
  error: 'x',
  warning: 'bell',
  info: 'bell',
};

const ICON_COLOR: Record<ToastType, string> = {
  success: 'text-success',
  error: 'text-danger',
  warning: 'text-warning',
  info: 'text-info',
};

@Component({
  selector: 'app-toast-stack',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .toast-stack { z-index: 1100; }
      .toast-stack > * { pointer-events: auto; }
    `,
  ],
  template: `
    <div class="toast-stack position-fixed top-0 end-0 m-3 d-flex flex-column gap-2" style="pointer-events:none">
      @for (t of ui.toasts(); track t.id) {
        <div
          class="d-flex align-items-start gap-3 rounded-3 border surface-card p-3 shadow-theme-md"
          style="width:20rem"
          [class]="border[t.type]"
        >
          <app-icon [name]="iconName[t.type]" [size]="20" [class]="iconColor[t.type]" />
          <div class="flex-grow-1">
            <p class="small fw-medium text-heading mb-0">{{ t.message }}</p>
          </div>
          <button type="button" (click)="ui.dismissToast(t.id)" class="btn btn-link p-0 text-muted-tx">
            <app-icon name="x" [size]="16" />
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastStackComponent {
  protected ui = inject(UiService);
  protected border = BORDER;
  protected iconName = ICON_NAME;
  protected iconColor = ICON_COLOR;
}
