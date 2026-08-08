import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { AVATAR_SIZE_MAP, AvatarSize } from './avatar.component';

@Component({
  selector: 'app-avatar-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="app-avatar-group d-flex">
      <ng-content />
      @if (extra() != null && extra()! > 0) {
        <span
          class="d-flex align-items-center justify-content-center rounded-circle fw-bold app-avatar-extra"
          [class]="sizeClass()"
        >
          +{{ extra() }}
        </span>
      }
    </div>
  `,
  styles: [
    `
      .app-avatar-group { margin-left: .5rem; }
      .app-avatar-group > * { margin-left: -.5rem; }
      .app-avatar-group app-avatar {
        border-radius: 9999px;
        box-shadow: 0 0 0 2px var(--tx-card-bg);
      }
      .app-avatar-extra {
        background: var(--color-gray-200, #e4e7ec);
        color: var(--tx-text);
        box-shadow: 0 0 0 2px var(--tx-card-bg);
      }
      .app-avatar-group .avatar-xs { height: 1.75rem; width: 1.75rem; font-size: 10px; }
      .app-avatar-group .avatar-sm { height: 2.25rem; width: 2.25rem; font-size: .75rem; }
      .app-avatar-group .avatar-md { height: 2.75rem; width: 2.75rem; font-size: .875rem; }
      .app-avatar-group .avatar-lg { height: 3.5rem; width: 3.5rem; font-size: 1rem; }
      .app-avatar-group .avatar-xl { height: 4rem; width: 4rem; font-size: 1.125rem; }
    `,
  ],
})
export class AvatarGroupComponent {
  /** number of extra avatars hidden, shown as +N */
  extra = input<number>();
  size = input<AvatarSize>('md');

  protected sizeClass = computed(() => AVATAR_SIZE_MAP[this.size()]);
}
