import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiService } from '@app/core/services/ui.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';
import { SwitchComponent } from '@app/components/ui/switch-toggle.component';

@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [FormsModule, CardComponent, IconComponent, SwitchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .sel-chev { right: .75rem; top: 50%; transform: translateY(-50%); pointer-events: none; }
      .dz-static { border: 2px dashed var(--tx-border); background: var(--tx-border-subtle); transition: all .15s; }
      .dz-static:hover { border-color: var(--color-brand-300); background: var(--color-brand-25); }
    `,
  ],
  template: `
    <div class="d-flex flex-column gap-4">
      <div>
        <h1 class="text-title-sm fw-bold text-heading">Formulários</h1>
        <p class="mt-1 small text-muted-tx mb-0">Inputs, selects, checkboxes e validação inline.</p>
      </div>

      <div class="row g-4">
        <div class="col-12 col-xl-6">
          <app-card title="Dados pessoais" subtitle="Preencha as informações do cliente" icon="forms">
            <form (ngSubmit)="onSubmit()" class="d-flex flex-column gap-4">
              <div class="row g-3">
                <div class="col-12 col-sm-6">
                  <label class="mb-2 d-block small fw-medium text-heading">Nome <span class="text-danger">*</span></label>
                  <input [(ngModel)]="form.name" name="name" placeholder="João da Silva" class="form-control surface-card border-themed text-body focus-ring" />
                </div>
                <div class="col-12 col-sm-6">
                  <label class="mb-2 d-block small fw-medium text-heading">Email</label>
                  <input type="email" [(ngModel)]="form.email" name="email" placeholder="email@exemplo.com" class="form-control surface-card border-themed text-body focus-ring" />
                </div>
              </div>

              <div>
                <label class="mb-2 d-block small fw-medium text-heading">País</label>
                <select [(ngModel)]="form.country" name="country" class="form-select surface-card border-themed text-body focus-ring">
                  <option value="BR">Brasil</option>
                  <option value="PT">Portugal</option>
                  <option value="US">Estados Unidos</option>
                </select>
              </div>

              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Mensagem</label>
                <textarea rows="4" [(ngModel)]="form.message" name="message" placeholder="Escreva aqui..." class="form-control surface-card border-themed text-body focus-ring"></textarea>
              </div>

              <div class="d-flex flex-wrap align-items-center gap-4">
                <label class="d-flex align-items-center gap-2 small text-body mb-0">
                  <input type="checkbox" [(ngModel)]="form.terms" name="terms" class="form-check-input mt-0" />
                  Aceito os termos
                </label>
                <div class="d-flex align-items-center gap-2">
                  <span class="small text-body">Notificações</span>
                  <app-switch [checked]="form.notifications" (checkedChange)="form.notifications = $event" />
                </div>
              </div>

              <div class="d-flex justify-content-end gap-2 border-top border-themed pt-4">
                <button type="button" class="btn btn-outline-secondary" style="height:2.5rem">Cancelar</button>
                <button type="submit" class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">
                  <app-icon name="check" [size]="16" /> Salvar
                </button>
              </div>
            </form>
          </app-card>
        </div>

        <div class="col-12 col-xl-6">
          <app-card title="Variações de input" subtitle="Estados e tamanhos" icon="forms">
            <div class="d-flex flex-column gap-4">
              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Padrão</label>
                <input placeholder="Texto..." class="form-control surface-card border-themed focus-ring" />
              </div>
              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Com sucesso</label>
                <input value="João da Silva" class="form-control is-valid focus-ring" />
                <p class="mt-1 small text-success mb-0">Tudo certo!</p>
              </div>
              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Com erro</label>
                <input value="invalid@" class="form-control is-invalid focus-ring" />
                <p class="mt-1 small text-danger mb-0">Email inválido</p>
              </div>
              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Desabilitado</label>
                <input value="Bloqueado" disabled class="form-control" />
              </div>
              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Radio</label>
                <div class="d-flex align-items-center gap-4">
                  @for (opt of ['start','pro','enterprise']; track opt) {
                    <label class="d-flex align-items-center gap-2 small text-body text-capitalize mb-0">
                      <input type="radio" name="plan" [value]="opt" [(ngModel)]="radio" class="form-check-input mt-0" />
                      {{ opt }}
                    </label>
                  }
                </div>
              </div>
              <div>
                <label class="mb-2 d-block small fw-medium text-heading">Slider</label>
                <input type="range" min="0" max="100" [(ngModel)]="slider" name="slider" class="form-range" />
                <div class="mt-1 d-flex justify-content-between small text-muted-tx">
                  <span>0%</span>
                  <span class="fw-semibold text-heading">{{ slider }}%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </app-card>
        </div>
      </div>

      <app-card title="Upload de arquivos" subtitle="Drag & drop ou clique para selecionar" icon="package">
        <label class="dz-static d-flex flex-column align-items-center justify-content-center rounded-3 px-4 py-5 text-center" style="cursor:pointer">
          <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand-subtle text-brand" style="height:3rem;width:3rem"><app-icon name="download" [size]="24" /></span>
          <p class="mt-3 small fw-medium text-heading mb-0">Arraste arquivos aqui</p>
          <p class="small text-muted-tx mb-0">ou clique para selecionar (PNG, JPG, PDF até 10 MB)</p>
          <input type="file" class="d-none" multiple />
        </label>
      </app-card>
    </div>
  `,
})
export class FormsPageComponent implements OnInit {
  private ui = inject(UiService);

  form = {
    name: '',
    email: '',
    country: 'BR',
    message: '',
    terms: false,
    notifications: true,
  };
  radio = 'pro';
  slider = 45;

  ngOnInit() {
    this.ui.setPageTitle('Formulários');
  }

  onSubmit() {
    this.ui.notifySuccess('Formulário salvo com sucesso!');
  }
}
