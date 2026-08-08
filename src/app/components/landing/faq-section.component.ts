import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ: FaqItem[] = [
  {
    q: 'O que está incluído no template?',
    a: 'Você recebe o código-fonte completo em Angular 19 + TypeScript, com dezenas de páginas e componentes prontos, dark mode, internacionalização, autenticação mockada e configuração de build otimizada.',
  },
  {
    q: 'Preciso saber TypeScript para usar?',
    a: 'Recomendamos conhecimento básico de Angular e TypeScript. O código é bem organizado e tipado, o que facilita a manutenção e reduz erros ao longo do desenvolvimento.',
  },
  {
    q: 'O template é responsivo e tem dark mode?',
    a: 'Sim. Todas as telas são mobile-first e totalmente responsivas, com suporte nativo a tema claro e escuro usando tokens de design consistentes.',
  },
  {
    q: 'Recebo atualizações futuras?',
    a: 'Sim. Todas as licenças incluem atualizações gratuitas com novos componentes, correções e melhorias de performance enquanto o produto estiver ativo.',
  },
  {
    q: 'Posso usar em projetos comerciais?',
    a: 'Com certeza. A licença permite uso em projetos comerciais e produtos para clientes. Consulte os termos completos para limites de revenda.',
  },
  {
    q: 'Como funciona o suporte?',
    a: 'Oferecemos suporte por email para todos os planos e suporte prioritário para os planos Pro e Enterprise, com tempos de resposta reduzidos.',
  },
];

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .faq-sec { scroll-margin-top: 5rem; }
      .faq-container { max-width: 48rem; }
      .faq-btn { background: transparent; border: 0; }
      .faq-chev { transition: transform .3s; }
      .faq-chev.open { transform: rotate(180deg); }
      .faq-grid { display: grid; transition: grid-template-rows .3s ease-in-out, opacity .3s; grid-template-rows: 0fr; opacity: 0; }
      .faq-grid.open { grid-template-rows: 1fr; opacity: 1; }
    `,
  ],
  template: `
    <section id="faq" class="faq-sec py-5">
      <div class="faq-container mx-auto px-3 px-sm-4">
        <div class="text-center">
          <span class="small fw-semibold text-uppercase text-brand" style="letter-spacing:.05em">FAQ</span>
          <h2 class="mt-2 text-title-sm text-md-title-md fw-bold text-heading">Perguntas frequentes</h2>
          <p class="mt-3 fs-6 text-muted-tx">Tudo o que você precisa saber antes de começar.</p>
        </div>

        <ul class="mt-5 d-flex flex-column gap-3 list-unstyled mb-0">
          @for (item of faq; track item.q; let i = $index) {
            <li class="surface-card overflow-hidden rounded-3 border border-themed">
              <button
                type="button"
                class="faq-btn d-flex w-100 align-items-center justify-content-between gap-4 px-4 py-3 text-start"
                (click)="open.set(open() === i ? -1 : i)"
                [attr.aria-expanded]="open() === i"
              >
                <span class="fw-semibold text-heading">{{ item.q }}</span>
                <app-icon name="chevron-down" [size]="20" class="flex-shrink-0 text-muted-tx faq-chev" [class.open]="open() === i" />
              </button>
              <div class="faq-grid" [class.open]="open() === i">
                <div class="overflow-hidden">
                  <p class="px-4 pb-3 small text-muted-tx mb-0">{{ item.a }}</p>
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class FaqSectionComponent {
  protected faq = FAQ;
  protected open = signal(0);
}
