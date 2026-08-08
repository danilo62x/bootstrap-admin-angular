# Bootstrap Admin / Angular

[Read in English](./README.md)

[![Licença: MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue.svg)](./LICENSE) ![Grátis](https://img.shields.io/badge/pre%C3%A7o-gr%C3%A1tis-brightgreen)

Bootstrap Admin / Angular é a implementação em Angular do layout admin Bootstrap: 5 templates irmãos compartilham as mesmas 25 telas e a mesma identidade visual, um por stack. Este aqui é feito com componentes standalone do Angular 19, estilizado com Bootstrap 5.3 compilado a partir do Sass. Autenticação e dados são fictícios, então a aplicação inteira roda sem backend. Vem com tema claro e escuro, três idiomas e configuração de PWA.

Demonstração ao vivo: https://template.dev.br/preview/bootstrap-admin-angular/

## Páginas incluídas

25 componentes standalone em `src/app/pages/`:

- Landing: página pública de marketing com hero, recursos e planos
- Login: formulário de acesso com validação e credenciais fictícias
- Register: formulário de criação de conta
- ForgotPassword: pedido de link de redefinição
- ResetPassword: formulário para definir a nova senha
- Dashboard: cartões de KPI com sparklines, gráficos e atividade recente
- Charts: página de analytics com gráficos de barra, área e rosca (ApexCharts)
- Forms: inputs, selects, date picker, upload de arquivos e validação inline
- Tables: tabela com ordenação, filtros, paginação e seleção de linhas
- Components: catálogo dos componentes de UI base
- UiAdvanced: modais, abas, toasts e outros widgets compostos
- Typography: escala tipográfica, títulos e utilitários de texto
- Integrations: cartões de serviços externos com liga/desliga
- Profile: página do usuário com dados pessoais e atividade
- Pricing: comparativo de planos
- Settings: preferências do app, tema e idioma
- Inbox: tela estilo webmail com pastas e lista de mensagens
- FileManager: listagem de arquivos com pastas e ações
- Gallery: grade de imagens
- Invoice: detalhe de fatura pronto para impressão
- Billing: formas de pagamento e histórico de faturas
- Documentation: página de referência do template dentro do app
- Maintenance: página isolada de manutenção
- ComingSoon: página isolada de pré-lançamento
- NotFound: página de erro 404

## Stack

- Angular 19 com componentes standalone e a sintaxe nova de fluxo de controle
- Bootstrap 5.3 compilado a partir do Sass
- TypeScript 5.6 em modo strict
- `@angular/service-worker` 19.2 para o build PWA
- Angular Router com rotas sob demanda e guard na área do app
- Transloco 8.3 para i18n (en, es, pt-BR)
- ApexCharts 5 via ng-apexcharts 1.15
- TanStack Angular Table 8.21
- Quill 2 via ngx-quill 27 para texto rico
- Date picker flatpickr 4.6
- Reactive forms para validação

## Requisitos

- Node.js 18 ou mais novo
- npm (o Angular CLI vem das devDependencies locais)

## Como rodar

```bash
npm install
npm start      # ng serve em http://localhost:4200
```

A autenticação é simulada em um serviço Angular, então nenhum backend é necessário. Credenciais de demonstração:

- `admin@template.com` / `admin123`
- `user@template.com` / `user123`

## Build de produção

```bash
npm run build
```

O Angular CLI grava o build de produção em `dist/`. O service worker só é habilitado na configuração de produção, então teste o PWA contra o build, não contra o `ng serve`.

## Estrutura do projeto

```
public/
├── assets/i18n/       en.json, es.json, pt-BR.json
└── manifest.webmanifest, pwa-*.png
src/
├── app/
│   ├── components/    layout (header, sidebar, footer) e UI compartilhada
│   ├── core/          serviços, guards e dados fictícios
│   ├── pages/         25 componentes de página standalone
│   ├── app.routes.ts  tabela de rotas com carregamento sob demanda
│   └── app.config.ts  providers (router, transloco, service worker)
└── styles.scss
```

## Tema e personalização

O `src/styles.scss` sobrescreve as variáveis Sass do Bootstrap antes do `@import "bootstrap/scss/bootstrap"`: `$primary` (#465fff), as cores de estado, `$font-family-sans-serif` (Outfit), a escala de raio e `$enable-shadows: false`. Abaixo ficam os tokens de design em tempo de execução, declarados como custom properties: a rampa da marca (`--color-brand-25` até `--color-brand-950`, com o 500 como primária #465fff), as cores de estado e os tokens semânticos de superfície sob o prefixo `--tx-` (sidebar, header, card, borda, texto). O modo escuro troca os valores `--tx-` em tempo de execução, a partir de uma classe no elemento raiz. Para trocar a marca, altere a rampa e os valores `--tx-` juntos. Mudar `$primary` recompila os componentes do framework; mudar a rampa da marca atualiza tudo o que é guiado por tokens, então mantenha os dois em sincronia.

## Internacionalização

Três idiomas em `public/assets/i18n/`: inglês, espanhol e português do Brasil. O Transloco carrega em tempo de execução e o seletor no header persiste a escolha.

## O mesmo layout em outras stacks

Este repositório é uma de 5 implementações do mesmo layout admin Bootstrap. Todas têm as mesmas 25 telas e a mesma identidade visual, e todas são gratuitas:

- React 19: https://github.com/danilo62x/bootstrap-admin-react
- Vue 3: https://github.com/danilo62x/bootstrap-admin-vue3
- Laravel 11 + Blade: https://github.com/danilo62x/bootstrap-admin-laravel
- Static HTML: https://github.com/danilo62x/bootstrap-admin-html

O catálogo completo de templates gratuitos e pagos está em https://template.dev.br

## Apoie o projeto

Este template é gratuito e licenciado sob MIT. Se ele te poupar tempo, você pode apoiar o trabalho com uma doação em https://template.dev.br/doar?template=bootstrap-admin-angular

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
