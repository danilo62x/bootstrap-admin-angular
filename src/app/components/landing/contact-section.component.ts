import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

const INFO: ContactInfo[] = [
  { icon: 'mail', label: 'Email', value: 'contato@template.com' },
  { icon: 'bell', label: 'Telefone', value: '+55 (11) 4002-8922' },
  { icon: 'globe', label: 'Endereço', value: 'Av. Paulista, 1000 — São Paulo, SP' },
];

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .ct-sec { scroll-margin-top: 5rem; background: var(--tx-border-subtle); }
      .ct-container { max-width: 80rem; }
      .ct-input { background: var(--tx-border-subtle); }
    `,
  ],
  template: `
    <section id="contact" class="ct-sec py-5">
      <div class="ct-container mx-auto px-3 px-sm-4">
        <div class="mx-auto text-center" style="max-width:42rem">
          <span class="small fw-semibold text-uppercase text-brand" style="letter-spacing:.05em">Contato</span>
          <h2 class="mt-2 text-title-sm text-md-title-md fw-bold text-heading">Fale com a gente</h2>
          <p class="mt-3 fs-6 text-muted-tx">Tem dúvidas? Envie uma mensagem e nossa equipe responde rapidinho.</p>
        </div>

        <div class="mt-5 row g-4">
          <div class="col-12 col-lg-6">
            <div class="d-flex flex-column justify-content-center gap-4 h-100">
              @for (item of info; track item.label) {
                <div class="d-flex align-items-start gap-4">
                  <span class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-3 bg-brand-subtle text-brand" style="height:3rem;width:3rem">
                    <app-icon [name]="item.icon" [size]="22" />
                  </span>
                  <div>
                    <p class="small fw-semibold text-heading mb-0">{{ item.label }}</p>
                    <p class="mt-1 small text-muted-tx mb-0">{{ item.value }}</p>
                  </div>
                </div>
              }

              <div class="surface-card mt-2 rounded-4 border border-themed p-4">
                <div class="d-flex align-items-center gap-2 text-success">
                  <app-icon name="check" [size]="18" [strokeWidth]="2.5" />
                  <p class="small fw-semibold text-heading mb-0">Resposta em até 24h</p>
                </div>
                <p class="mt-2 small text-muted-tx mb-0">
                  Atendimento de segunda a sexta, das 9h às 18h (horário de Brasília).
                </p>
              </div>
            </div>
          </div>

          <div class="col-12 col-lg-6">
            <form (ngSubmit)="handleSubmit()" class="surface-card rounded-4 border border-themed p-4 shadow-theme-sm">
              <div class="d-flex flex-column gap-4">
                <div>
                  <label class="mb-2 d-block small fw-medium text-heading" for="contact-nome">Nome</label>
                  <input
                    id="contact-nome"
                    name="nome"
                    type="text"
                    required
                    [(ngModel)]="nome"
                    placeholder="Seu nome"
                    class="ct-input form-control focus-ring"
                  />
                </div>

                <div>
                  <label class="mb-2 d-block small fw-medium text-heading" for="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    [(ngModel)]="email"
                    placeholder="seu@email.com"
                    class="ct-input form-control focus-ring"
                  />
                </div>

                <div>
                  <label class="mb-2 d-block small fw-medium text-heading" for="contact-mensagem">Mensagem</label>
                  <textarea
                    id="contact-mensagem"
                    name="mensagem"
                    required
                    rows="4"
                    [(ngModel)]="mensagem"
                    placeholder="Como podemos ajudar?"
                    class="ct-input form-control focus-ring"
                    style="resize:none"
                  ></textarea>
                </div>

                <button type="submit" class="btn btn-brand d-flex w-100 align-items-center justify-content-center gap-2 focus-ring" style="height:2.75rem">
                  <app-icon name="mail" [size]="18" />
                  Enviar mensagem
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSectionComponent {
  private ui = inject(UiService);
  protected info = INFO;
  protected nome = '';
  protected email = '';
  protected mensagem = '';

  handleSubmit() {
    this.ui.notifySuccess('Mensagem enviada!');
    this.nome = '';
    this.email = '';
    this.mensagem = '';
  }
}
