import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type Placement = 'top' | 'bottom' | 'left' | 'right';

const POS: Record<Placement, string> = {
  top: 'tt-top',
  bottom: 'tt-bottom',
  left: 'tt-left',
  right: 'tt-right',
};

@Component({
  selector: 'app-tooltip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .tt-wrap { display: inline-flex; }
      .tt-bubble {
        pointer-events: none; position: absolute; z-index: 30; white-space: nowrap;
        border-radius: .375rem; padding: .375rem .625rem; font-size: .75rem; font-weight: 500;
        color: #fff; opacity: 0; transition: opacity .15s;
        box-shadow: var(--shadow-theme-md);
      }
      :root .tt-bubble { background: #101828; }
      :root.dark .tt-bubble { background: #344054; }
      .tt-wrap:hover .tt-bubble, .tt-wrap:focus-within .tt-bubble { opacity: 1; }
      .tt-arrow { position: absolute; height: .5rem; width: .5rem; transform: rotate(45deg); }
      :root .tt-arrow { background: #101828; }
      :root.dark .tt-arrow { background: #344054; }

      .tt-top { bottom: 100%; left: 50%; transform: translateX(-50%); margin-bottom: .5rem; }
      .tt-bottom { top: 100%; left: 50%; transform: translateX(-50%); margin-top: .5rem; }
      .tt-left { right: 100%; top: 50%; transform: translateY(-50%); margin-right: .5rem; }
      .tt-right { left: 100%; top: 50%; transform: translateY(-50%); margin-left: .5rem; }
      .tt-top .tt-arrow { top: 100%; left: 50%; transform: translateX(-50%) rotate(45deg); margin-top: -.25rem; }
      .tt-bottom .tt-arrow { bottom: 100%; left: 50%; transform: translateX(-50%) rotate(45deg); margin-bottom: -.25rem; }
      .tt-left .tt-arrow { left: 100%; top: 50%; transform: translateY(-50%) rotate(45deg); margin-left: -.25rem; }
      .tt-right .tt-arrow { right: 100%; top: 50%; transform: translateY(-50%) rotate(45deg); margin-right: -.25rem; }
    `,
  ],
  template: `
    <span class="tt-wrap position-relative">
      <ng-content />
      <span role="tooltip" class="tt-bubble" [class]="pos()">
        {{ content() }}
        <span class="tt-arrow"></span>
      </span>
    </span>
  `,
})
export class TooltipComponent {
  content = input<string>('');
  placement = input<Placement>('top');

  protected pos = computed(() => POS[this.placement()]);
}
