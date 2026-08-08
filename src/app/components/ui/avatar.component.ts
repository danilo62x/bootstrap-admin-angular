import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'offline' | 'busy';

export const AVATAR_SIZE_MAP: Record<AvatarSize, string> = {
  xs: 'avatar-xs',
  sm: 'avatar-sm',
  md: 'avatar-md',
  lg: 'avatar-lg',
  xl: 'avatar-xl',
};

const STATUS_SIZE: Record<AvatarSize, string> = {
  xs: 'status-xs',
  sm: 'status-sm',
  md: 'status-md',
  lg: 'status-lg',
  xl: 'status-xl',
};

const STATUS_COLOR: Record<AvatarStatus, string> = {
  online: 'bg-success',
  offline: 'bg-secondary',
  busy: 'bg-danger',
};

function initials(name?: string) {
  if (!name) return '?';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

@Component({
  selector: 'app-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .avatar-xs { height: 1.75rem; width: 1.75rem; font-size: 10px; }
      .avatar-sm { height: 2.25rem; width: 2.25rem; font-size: .75rem; }
      .avatar-md { height: 2.75rem; width: 2.75rem; font-size: .875rem; }
      .avatar-lg { height: 3.5rem; width: 3.5rem; font-size: 1rem; }
      .avatar-xl { height: 4rem; width: 4rem; font-size: 1.125rem; }
      .status-xs { height: .5rem; width: .5rem; }
      .status-sm { height: .625rem; width: .625rem; }
      .status-md { height: .75rem; width: .75rem; }
      .status-lg { height: .875rem; width: .875rem; }
      .status-xl { height: 1rem; width: 1rem; }
    `,
  ],
  template: `
    <span class="position-relative d-inline-flex flex-shrink-0">
      @if (src()) {
        <img [src]="src()" [alt]="name() ?? ''" class="rounded-circle object-fit-cover" [class]="sizeClass()" />
      } @else {
        <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fw-bold text-white" [class]="sizeClass()">
          {{ initials() }}
        </span>
      }
      @if (status()) {
        <span
          class="position-absolute bottom-0 end-0 rounded-circle border border-2"
          [class]="statusSizeClass() + ' ' + statusColorClass()"
          style="border-color: var(--tx-card-bg) !important"
        ></span>
      }
    </span>
  `,
})
export class AvatarComponent {
  src = input<string>();
  name = input<string>();
  size = input<AvatarSize>('md');
  status = input<AvatarStatus>();

  protected sizeClass = computed(() => AVATAR_SIZE_MAP[this.size()]);
  protected statusSizeClass = computed(() => STATUS_SIZE[this.size()]);
  protected statusColorClass = computed(() => {
    const s = this.status();
    return s ? STATUS_COLOR[s] : '';
  });
  protected initials = computed(() => initials(this.name()));
}
