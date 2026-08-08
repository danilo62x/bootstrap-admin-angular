import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.footer-link:hover { color: var(--color-brand-500) !important; }`],
  template: `
    <footer class="surface-header border-top px-3 py-4 px-md-4">
      <div class="d-flex flex-column align-items-start justify-content-between gap-2 flex-sm-row align-items-sm-center">
        <p class="small text-muted-tx mb-0">
          © {{ year }} Bootstrap Admin Template. Construído com Angular 19 + TypeScript + Bootstrap 5.3.
        </p>
        <div class="d-flex align-items-center gap-4 small text-muted-tx">
          <a href="#" class="footer-link text-muted-tx text-decoration-none">Documentação</a>
          <a href="#" class="footer-link text-muted-tx text-decoration-none">Suporte</a>
          <a href="#" class="footer-link text-muted-tx text-decoration-none">Changelog</a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterBarComponent {
  protected year = new Date().getFullYear();
}
