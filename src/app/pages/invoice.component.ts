import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { IconComponent } from '@app/components/ui/icon-base.component';

interface InvoiceItem {
  desc: string;
  detail: string;
  qty: number;
  unit: number;
}

const ITEMS: InvoiceItem[] = [
  { desc: 'Plano Pro — assinatura anual', detail: '01/06/2026 a 31/05/2027', qty: 1, unit: 1548.0 },
  { desc: 'Usuários adicionais', detail: '5 assentos extras', qty: 5, unit: 29.0 },
  { desc: 'Armazenamento extra', detail: 'Pacote de 250 GB', qty: 2, unit: 49.0 },
  { desc: 'Suporte prioritário 24/7', detail: 'Add-on mensal', qty: 1, unit: 199.0 },
];

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <div class="d-flex flex-column gap-3 flex-sm-row align-items-sm-center justify-content-sm-between d-print-none">
        <div>
          <h1 class="text-title-sm fw-bold text-heading">Fatura</h1>
          <p class="mt-1 small text-muted-tx mb-0">Detalhamento da cobrança e itens do pedido.</p>
        </div>
        <div class="d-flex flex-wrap align-items-center gap-2">
          <button type="button" (click)="ui.notifySuccess('Download da fatura iniciado!')" class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem">
            <app-icon name="download" [size]="16" /> Baixar PDF
          </button>
          <button type="button" (click)="ui.notifySuccess('Enviando para a impressora...')" class="btn btn-outline-secondary d-inline-flex align-items-center gap-2" style="height:2.5rem">
            <app-icon name="copy" [size]="16" /> Imprimir
          </button>
          <button type="button" (click)="ui.notifySuccess('Fatura enviada por email!')" class="btn btn-outline-secondary d-inline-flex align-items-center gap-2" style="height:2.5rem">
            <app-icon name="mail" [size]="16" /> Enviar
          </button>
        </div>
      </div>

      <div class="surface-card mx-auto rounded-4 border border-themed shadow-theme-sm" style="max-width:56rem">
        <div class="d-flex flex-column gap-4 p-4 p-md-5">
          <!-- Header -->
          <div class="d-flex flex-column gap-4 border-bottom border-themed pb-4 flex-sm-row align-items-sm-start justify-content-sm-between">
            <div class="d-flex align-items-center gap-3">
              <div class="d-flex align-items-center justify-content-center rounded-3 bg-brand text-white" style="height:3rem;width:3rem">
                <app-icon name="zap" [size]="24" />
              </div>
              <div>
                <p class="fs-5 fw-bold text-heading mb-0">Acme Tecnologia Ltda.</p>
                <p class="small text-muted-tx mb-0">contato&#64;acme.com.br</p>
              </div>
            </div>
            <div class="text-start text-sm-end">
              <h2 class="fs-5 fw-bold text-heading mb-0">FATURA #2026-0042</h2>
              <p class="mt-1 small text-muted-tx mb-0">Emissão: 28/05/2026</p>
              <p class="small text-muted-tx mb-0">Vencimento: 12/06/2026</p>
              <span class="mt-2 d-inline-flex rounded-pill px-3 py-1 small fw-semibold" [class]="paid ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'">
                {{ paid ? 'Pago' : 'Pendente' }}
              </span>
            </div>
          </div>

          <!-- Bill from / to -->
          <div class="row g-4">
            <div class="col-12 col-sm-6">
              <p class="small fw-semibold text-uppercase text-muted-tx">De</p>
              <p class="mt-2 small fw-semibold text-heading mb-0">Acme Tecnologia Ltda.</p>
              <p class="mt-1 small text-body mb-0">CNPJ: 12.345.678/0001-90</p>
              <p class="small text-body mb-0">Av. Paulista, 1000 — Sala 142</p>
              <p class="small text-body mb-0">São Paulo, SP — 01310-100</p>
            </div>
            <div class="col-12 col-sm-6 text-sm-end">
              <p class="small fw-semibold text-uppercase text-muted-tx">Para</p>
              <p class="mt-2 small fw-semibold text-heading mb-0">Marina Costa — Studio MC</p>
              <p class="mt-1 small text-body mb-0">CNPJ: 98.765.432/0001-21</p>
              <p class="small text-body mb-0">Rua das Flores, 250 — Conj. 8</p>
              <p class="small text-body mb-0">Belo Horizonte, MG — 30140-071</p>
            </div>
          </div>

          <!-- Line items -->
          <div class="table-responsive">
            <table class="table align-middle small mb-0 text-body">
              <thead>
                <tr class="border-bottom border-themed text-uppercase text-muted-tx">
                  <th class="py-3 pe-4 fw-medium">Descrição</th>
                  <th class="py-3 px-4 text-center fw-medium">Qtd.</th>
                  <th class="py-3 px-4 text-end fw-medium">Preço unit.</th>
                  <th class="py-3 ps-4 text-end fw-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                @for (item of items; track item.desc) {
                  <tr class="text-body border-bottom border-themed">
                    <td class="py-3 pe-4">
                      <p class="fw-medium text-heading mb-0">{{ item.desc }}</p>
                      <p class="mt-1 small text-muted-tx mb-0">{{ item.detail }}</p>
                    </td>
                    <td class="py-3 px-4 text-center">{{ item.qty }}</td>
                    <td class="py-3 px-4 text-end">{{ brl(item.unit) }}</td>
                    <td class="py-3 ps-4 text-end fw-medium text-heading">{{ brl(item.qty * item.unit) }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <!-- Summary -->
          <div class="d-flex justify-content-end">
            <div class="w-100 d-flex flex-column gap-3" style="max-width:20rem">
              <div class="d-flex align-items-center justify-content-between small">
                <span class="text-muted-tx">Subtotal</span>
                <span class="fw-medium text-heading">{{ brl(subtotal) }}</span>
              </div>
              <div class="d-flex align-items-center justify-content-between small">
                <span class="text-muted-tx">Desconto</span>
                <span class="fw-medium text-success">− {{ brl(discount) }}</span>
              </div>
              <div class="d-flex align-items-center justify-content-between small">
                <span class="text-muted-tx">Impostos (5%)</span>
                <span class="fw-medium text-heading">{{ brl(tax) }}</span>
              </div>
              <div class="d-flex align-items-center justify-content-between border-top border-themed pt-3">
                <span class="small fw-semibold text-heading">Total</span>
                <span class="fs-5 fw-bold text-brand">{{ brl(total) }}</span>
              </div>
            </div>
          </div>

          <!-- Note -->
          <div class="rounded-3 border border-themed p-3" style="background:var(--tx-border-subtle)">
            <div class="d-flex align-items-start gap-3">
              <span class="mt-1 text-brand"><app-icon name="info" [size]="18" /></span>
              <div>
                <p class="small fw-medium text-heading mb-0">Observações</p>
                <p class="mt-1 small text-body mb-0">
                  Pagamento via PIX, boleto ou cartão de crédito. Em caso de atraso, será aplicada multa
                  de 2% acrescida de juros de 1% ao mês. Obrigado pela preferência!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class InvoicePageComponent {
  protected ui = inject(UiService);
  protected items = ITEMS;

  protected subtotal = ITEMS.reduce((sum, i) => sum + i.qty * i.unit, 0);
  protected discount = 90.0;
  protected taxBase = this.subtotal - this.discount;
  protected tax = this.taxBase * 0.05;
  protected total = this.taxBase + this.tax;
  protected paid = false;

  protected brl = (value: number) => BRL.format(value);

  constructor() {
    this.ui.setPageTitle('Fatura');
  }
}
