import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { IconComponent } from './icon-base.component';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.modal-backdrop-blur { background: rgba(16,24,40,.6); backdrop-filter: blur(2px); z-index: 1080; }`],
  template: `
    @if (open) {
      <div
        class="modal-backdrop-blur position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4"
        (click)="onBackdrop($event)"
      >
        <div
          class="surface-card position-relative w-100 overflow-hidden rounded-4 border border-themed shadow-theme-lg"
          [class]="sizeClass"
        >
          @if (title || closable) {
            <header class="d-flex align-items-center justify-content-between border-bottom border-themed px-4 py-3">
              <div>
                @if (title) { <h3 class="fs-6 fw-semibold text-heading mb-0">{{ title }}</h3> }
                @if (subtitle) { <p class="mt-1 small text-muted-tx mb-0">{{ subtitle }}</p> }
              </div>
              @if (closable) {
                <button type="button" (click)="close()" class="btn btn-link p-0 text-muted-tx" aria-label="Fechar">
                  <app-icon name="x" [size]="20" />
                </button>
              }
            </header>
          }
          <div class="px-4 py-4">
            <ng-content />
          </div>
          <ng-content select="[modal-footer]" />
        </div>
      </div>
    }
  `,
})
export class ModalComponent {
  @Input() open = false;
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() closable = true;
  @Output() openChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  get sizeClass() {
    const map = { sm: 'modal-sm-w', md: 'modal-md-w', lg: 'modal-lg-w', xl: 'modal-xl-w' };
    return map[this.size];
  }

  close() {
    this.openChange.emit(false);
    this.closed.emit();
  }

  onBackdrop(e: MouseEvent) {
    if (e.target === e.currentTarget) this.close();
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    if (this.open) this.close();
  }
}
