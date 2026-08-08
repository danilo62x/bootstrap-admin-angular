import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface FooterColumn {
  title: string;
  links: string[];
}

const COLUMNS: FooterColumn[] = [
  {
    title: 'Produto',
    links: ['Recursos', 'Preços', 'Integrações', 'Changelog'],
  },
  {
    title: 'Empresa',
    links: ['Sobre', 'Blog', 'Carreiras', 'Contato'],
  },
  {
    title: 'Legal',
    links: ['Privacidade', 'Termos', 'Cookies', 'Licença'],
  },
];

const SOCIAL = ['globe', 'mail', 'users', 'star'];

@Component({
  selector: 'app-landing-footer',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .lf-container { max-width: 80rem; }
      .lf-social:hover { background: var(--tx-border-subtle); color: var(--color-brand-600) !important; }
      .lf-link:hover { color: var(--color-brand-600) !important; }
    `,
  ],
  template: `
    <footer class="border-top border-themed surface-card">
      <div class="lf-container mx-auto px-3 px-sm-4 py-5">
        <div class="row g-4">
          <div class="col-12 col-md-5">
            <div class="d-flex align-items-center gap-2">
              <span class="d-flex align-items-center justify-content-center rounded-3 bg-brand fs-5 fw-bold text-white shadow-theme-md" style="height:2.25rem;width:2.25rem">
                A
              </span>
              <span class="fs-5 fw-bold text-heading">Admin Template</span>
            </div>
            <p class="mt-3 small text-muted-tx" style="max-width:20rem">
              O template admin moderno para acelerar o desenvolvimento do seu próximo produto.
            </p>
            <div class="mt-4 d-flex gap-2">
              @for (icon of social; track icon) {
                <a href="#" [attr.aria-label]="icon" class="lf-social d-flex align-items-center justify-content-center rounded-circle border border-themed text-muted-tx text-decoration-none" style="height:2.5rem;width:2.5rem">
                  <app-icon [name]="icon" [size]="18" />
                </a>
              }
            </div>
          </div>

          @for (col of columns; track col.title) {
            <div class="col-6 col-md">
              <h3 class="small fw-semibold text-heading">{{ col.title }}</h3>
              <ul class="mt-3 d-flex flex-column gap-3 list-unstyled mb-0">
                @for (link of col.links; track link) {
                  <li>
                    <a href="#" class="lf-link small text-muted-tx text-decoration-none">{{ link }}</a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <div class="mt-5 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 border-top border-themed pt-4">
          <p class="small text-muted-tx mb-0">© 2026 Admin Template. Todos os direitos reservados.</p>
          <p class="d-flex align-items-center gap-2 small text-muted-tx mb-0">
            Feito com <app-icon name="zap" [size]="14" class="text-brand" /> em Angular 19
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class LandingFooterComponent {
  protected columns = COLUMNS;
  protected social = SOCIAL;
}
