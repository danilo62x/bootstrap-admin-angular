import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { UiService } from '@app/core/services/ui.service';
import { AuthService } from '@app/core/services/auth.service';
import { CardComponent } from '@app/components/ui/card.component';
import { IconComponent } from '@app/components/ui/icon-base.component';

const ACTIVITY = [
  { id: 1, title: 'Atualizou o perfil', time: 'Há 2 horas' },
  { id: 2, title: 'Aprovou pagamento #00023', time: 'Há 5 horas' },
  { id: 3, title: 'Comentou em "Roadmap 2026"', time: 'Ontem' },
  { id: 4, title: 'Entrou no time de Produto', time: 'Há 3 dias' },
];

const SKILLS = [
  { name: 'Angular / TypeScript', level: 92 },
  { name: 'Bootstrap 5', level: 88 },
  { name: 'UX & Product Design', level: 76 },
  { name: 'Node.js', level: 70 },
  { name: 'Postgres / SQL', level: 65 },
];

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CardComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.skill-track { height: .5rem; background: var(--tx-border-subtle); }`],
  template: `
    <div class="d-flex flex-column gap-4">
      <app-card>
        <div class="d-flex flex-column align-items-center gap-4 flex-md-row align-items-md-start justify-content-md-between">
          <div class="d-flex flex-column align-items-center gap-3 flex-md-row align-items-md-center">
            <span class="d-flex align-items-center justify-content-center rounded-circle bg-brand fs-2 fw-bold text-white shadow-theme-md" style="height:5rem;width:5rem">{{ initials() }}</span>
            <div class="text-center text-md-start">
              <h1 class="fs-4 fw-semibold text-heading mb-0">{{ auth.user()?.name ?? 'Convidado' }}</h1>
              <p class="small text-muted-tx mb-0">{{ auth.user()?.role ?? '—' }}</p>
              <p class="mt-1 small text-muted-tx mb-0">{{ auth.user()?.email ?? '' }}</p>
              <div class="mt-3 d-flex flex-wrap align-items-center justify-content-center gap-2 justify-content-md-start">
                <span class="d-inline-flex align-items-center rounded-pill bg-success-subtle px-2 py-1 small fw-medium text-success">
                  <span class="me-1 d-inline-flex rounded-circle bg-success" style="height:.5rem;width:.5rem"></span> Online
                </span>
                <span class="d-inline-flex rounded-pill bg-brand-subtle px-2 py-1 small fw-medium text-brand">Premium</span>
              </div>
            </div>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-secondary d-inline-flex align-items-center gap-2" style="height:2.5rem"><app-icon name="mail" [size]="16" /> Mensagem</button>
            <button class="btn btn-brand d-inline-flex align-items-center gap-2" style="height:2.5rem"><app-icon name="edit" [size]="16" /> Editar perfil</button>
          </div>
        </div>
      </app-card>

      <div class="row g-4">
        <div class="col-12 col-sm-4"><div class="surface-card rounded-4 border border-themed p-4 shadow-theme-sm"><p class="small text-muted-tx mb-0">Pedidos</p><p class="mt-1 fs-3 fw-bold text-heading mb-0">128</p></div></div>
        <div class="col-12 col-sm-4"><div class="surface-card rounded-4 border border-themed p-4 shadow-theme-sm"><p class="small text-muted-tx mb-0">Projetos</p><p class="mt-1 fs-3 fw-bold text-heading mb-0">12</p></div></div>
        <div class="col-12 col-sm-4"><div class="surface-card rounded-4 border border-themed p-4 shadow-theme-sm"><p class="small text-muted-tx mb-0">Membro desde</p><p class="mt-1 fs-3 fw-bold text-heading mb-0">2024</p></div></div>
      </div>

      <div class="row g-4">
        <div class="col-12 col-xl-8">
          <app-card title="Informações pessoais" icon="user">
            <dl class="row g-4 small mb-0">
              <div class="col-12 col-sm-6"><dt class="text-muted-tx">Nome completo</dt><dd class="mt-1 fw-medium text-heading mb-0">{{ auth.user()?.name ?? '—' }}</dd></div>
              <div class="col-12 col-sm-6"><dt class="text-muted-tx">Email</dt><dd class="mt-1 fw-medium text-heading mb-0">{{ auth.user()?.email ?? '—' }}</dd></div>
              <div class="col-12 col-sm-6"><dt class="text-muted-tx">Telefone</dt><dd class="mt-1 fw-medium text-heading mb-0">+55 (11) 9 8765-4321</dd></div>
              <div class="col-12 col-sm-6"><dt class="text-muted-tx">Localização</dt><dd class="mt-1 fw-medium text-heading mb-0">São Paulo, BR</dd></div>
              <div class="col-12"><dt class="text-muted-tx">Sobre</dt><dd class="mt-1 text-body mb-0">Designer e desenvolvedor focado em produtos digitais com atenção a detalhes.</dd></div>
            </dl>
          </app-card>
        </div>

        <div class="col-12 col-xl-4">
          <app-card title="Atividade recente" icon="bell">
            <ul class="d-flex flex-column gap-4 list-unstyled mb-0">
              @for (item of activity; track item.id) {
                <li class="d-flex align-items-start gap-3">
                  <span class="mt-1 d-flex flex-shrink-0 rounded-circle bg-brand" style="height:.5rem;width:.5rem"></span>
                  <div>
                    <p class="small fw-medium text-heading mb-0">{{ item.title }}</p>
                    <p class="small text-muted-tx mb-0">{{ item.time }}</p>
                  </div>
                </li>
              }
            </ul>
          </app-card>
        </div>
      </div>

      <app-card title="Habilidades" icon="star">
        <div class="d-flex flex-column gap-4">
          @for (skill of skills; track skill.name) {
            <div>
              <div class="mb-1 d-flex align-items-center justify-content-between small">
                <span class="fw-medium text-heading">{{ skill.name }}</span>
                <span class="small text-muted-tx">{{ skill.level }}%</span>
              </div>
              <div class="skill-track overflow-hidden rounded-pill">
                <div class="h-100 rounded-pill bg-brand" [style.width.%]="skill.level"></div>
              </div>
            </div>
          }
        </div>
      </app-card>
    </div>
  `,
})
export class ProfilePageComponent implements OnInit {
  private ui = inject(UiService);
  protected auth = inject(AuthService);
  protected activity = ACTIVITY;
  protected skills = SKILLS;

  initials = computed(() => {
    const u = this.auth.user();
    if (!u) return '?';
    return u.name.split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
  });

  ngOnInit() {
    this.ui.setPageTitle('Meu Perfil');
  }
}
