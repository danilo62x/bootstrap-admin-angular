import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { IconComponent } from './icon-base.component';
import { LANGUAGES, type LanguageCode } from '@app/core/transloco-loader';

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="position-relative">
      <button
        type="button"
        class="btn btn-light d-flex align-items-center justify-content-center rounded-circle border border-themed p-0"
        style="height:2.5rem;width:2.5rem"
        [title]="current().label"
        aria-label="Language"
        (click)="open.set(!open()); $event.stopPropagation()"
      >
        <span aria-hidden="true">{{ current().flag }}</span>
      </button>
      @if (open()) {
        <div class="surface-card position-absolute end-0 mt-2 rounded-3 border border-themed py-1 shadow-theme-lg" style="width:11rem">
          @for (lang of languages; track lang.code) {
            <button
              type="button"
              class="d-flex w-100 align-items-center gap-2 px-3 py-2 small bg-transparent border-0 text-start lang-item"
              [class]="lang.code === current().code ? 'fw-medium text-brand' : 'text-body'"
              (click)="choose(lang.code)"
            >
              <span aria-hidden="true">{{ lang.flag }}</span>
              {{ lang.label }}
              @if (lang.code === current().code) {
                <app-icon name="check" [size]="14" class="ms-auto" />
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [`.lang-item:hover { background: var(--tx-border-subtle); }`],
})
export class LanguageSwitcherComponent {
  private transloco = inject(TranslocoService);
  protected readonly languages = LANGUAGES;
  protected open = signal(false);
  protected active = signal<string>(this.transloco.getActiveLang());

  protected current = () => this.languages.find((l) => l.code === this.active()) ?? this.languages[0];

  choose(code: LanguageCode) {
    this.transloco.setActiveLang(code);
    this.active.set(code);
    try {
      localStorage.setItem('lang', code);
    } catch {}
    this.open.set(false);
  }

  @HostListener('document:click')
  onDocClick() {
    this.open.set(false);
  }
}
