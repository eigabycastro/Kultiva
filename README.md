<div align="center">

<img src="src/assets/logo-kultiva.png" alt="Logo da Kultiva" width="96" />

# Kultiva

**Do campo direto para quem vende.**

Plataforma web B2B que conecta pequenos e médios produtores rurais ao varejo da região:<br/>
o produtor publica o que colheu, o mercado encontra perto de casa e o pedido baixa o estoque sozinho.

<<<<<<< Updated upstream
![Release](https://img.shields.io/badge/release-v1.0.1-1f5f24)
=======
![Release](https://img.shields.io/badge/release-v1.0-1f5f24)
>>>>>>> Stashed changes
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2d3748?logo=prisma&logoColor=white)
![Testes](https://img.shields.io/badge/testes-27_passando-2e7d32)

Agro + Sustentabilidade · UNIVÁS

### 🌐 [kultiva-two.vercel.app](https://kultiva-two.vercel.app/)

[Acessar o sistema](https://kultiva-two.vercel.app/) · [Documentação da API (Swagger)](https://kultiva-api.onrender.com/docs) · [Contas de demonstração](#contas-de-demonstração)

</div>

<p align="center">
  <img src="docs/img/dashboard-produtor.jpg" alt="Visão geral do produtor com vendas por semana, demandas da região e pedidos recentes" width="860" />
</p>

---

## Sumário

- [O problema](#o-problema)
- [Público-alvo](#público-alvo)
- [Backlog (histórias de usuário)](#backlog-histórias-de-usuário)
- [Entregas por release](#entregas-por-release)
- [Como rodar](#como-rodar)
- [Roteiro da demonstração](#roteiro-da-demonstração)
- [Regra de negócio](#regra-de-negócio)
- [Modelo de dados](#modelo-de-dados)
- [API](#api)
- [Segurança](#segurança)
- [Telas](#telas)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Testes e CI](#testes-e-ci)
- [Tecnologias e por que foram escolhidas](#tecnologias-e-por-que-foram-escolhidas)
- [Deploy](#deploy)
- [Uso de IA](#uso-de-ia)
- [Equipe](#equipe)
- [Próximos passos](#próximos-passos)

## O problema

A venda de hortifruti entre produtor e varejo ainda é feita por telefone e WhatsApp, item a item, sem histórico. O produtor depende de atravessadores e não sabe quem vai comprar a colheita; o mercado não sabe quem produz perto dele nem quanto há disponível.

A Kultiva resolve isso com:

- **Busca por região:** a distância entre o varejista e cada propriedade é calculada e entra no filtro e na ordenação.
- **Estoque em tempo real:** cada pedido aceito baixa a quantidade disponível, e o sistema não aceita pedido acima do estoque.
- **Procura-se:** o varejista publica o que precisa e os produtores compatíveis são avisados na hora.
- **Negociação pelo chat:** produtor e varejista conversam dentro da plataforma, com a oferta negociada ao lado.
- **Histórico de pedidos:** compras e vendas registradas, com filtro, busca e exportação em CSV.

## Público-alvo

| Perfil | Quem é | O que precisa |
| --- | --- | --- |
| **Produtor** | Pequeno e médio produtor rural de hortifruti do Sul de Minas (sítios, chácaras, agricultura familiar) | Vender a colheita sem atravessador, saber o que a região está procurando e controlar o estoque |
| **Varejista** | Mercados de bairro, hortifrutis, restaurantes, escolas (merenda) e distribuidoras da região | Encontrar produto fresco perto, comparar preço e comprar de vários produtores num lugar só |
| **Administrador** | Equipe Kultiva | Moderar contas e manter a plataforma confiável |

## Backlog (histórias de usuário)

Prioridade: **Alta** entra no MVP; **Média** e **Baixa** são extras. Os números (USxx) aparecem nos comentários do código.

| ID | História | Prioridade | Situação |
| --- | --- | :---: | :---: |
| US01 | Como **produtor ou varejista**, quero me cadastrar informando o CEP, para que meu endereço e minha localização sejam preenchidos sozinhos. | Alta | ✅ |
| US02 | Como **usuário**, quero entrar e sair com e-mail e senha, para acessar só a área do meu perfil. | Alta | ✅ |
| US03 | Como **produtor**, quero cadastrar minhas propriedades, para que os compradores saibam de onde vem o produto e a que distância estou. | Alta | ✅ |
| US04 | Como **produtor**, quero publicar, editar, pausar e excluir ofertas com preço, quantidade e data de colheita, para vender o que colhi. | Alta | ✅ |
| US05 | Como **varejista**, quero buscar produtos por nome, categoria, preço e distância, para achar fornecedores perto de mim. | Alta | ✅ |
| US06 | Como **varejista**, quero fazer um pedido com vários itens do mesmo produtor, para comprar tudo de uma vez. | Alta | ✅ |
| US07 | Como **produtor**, quero aceitar ou recusar pedidos e ver o estoque baixar sozinho, para nunca vender o que não tenho. | Alta | ✅ |
| US08 | Como **varejista e produtor**, quero ver o histórico de pedidos com filtros e exportar em CSV, para controlar compras e vendas. | Alta | ✅ |
| US09 | Como **varejista**, quero publicar um Procura-se com quantidade e preço máximo, para que os produtores compatíveis me ofereçam o que preciso. | Alta | ✅ |
| US10 | Como **produtor**, quero ver os Procura-se da minha região, para vender antes mesmo de colher. | Média | ✅ |
| US11 | Como **produtor ou varejista**, quero negociar pelo chat com a oferta ao lado, para fechar o preço sem sair da plataforma. | Média | ✅ (atualiza a cada 5 s) |
| US12 | Como **usuário**, quero receber notificações de pedidos, mensagens e Procura-se, para responder rápido. | Média | ✅ |
| US13 | Como **produtor**, quero um painel com vendas por semana e produtos mais vendidos, para planejar o plantio. | Média | ✅ |
| US14 | Como **varejista**, quero favoritar ofertas, para recomprar dos mesmos produtores com facilidade. | Baixa | ✅ |
| US15 | Como **administrador**, quero bloquear e desbloquear contas, para manter a plataforma segura. | Alta | ✅ |
| US16 | Como **produtor**, quero cadastrar um produto que ainda não está na lista, para vender itens menos comuns. | Baixa | ✅ |
| US17 | Como **produtor**, quero um calendário de safra com colheitas, fim de ofertas e entregas, para organizar a semana. | Baixa | ✅ |
| US18 | Como **produtor**, quero ver a tendência de preço dos meus produtos, para decidir quanto cobrar. | Baixa | ✅ |
| US19 | Como **usuário**, quero recuperar minha senha por e-mail, para não perder o acesso à conta. | Baixa | ⏳ |

## Entregas por release

<<<<<<< Updated upstream
| Release | Tag | O que marca |
| --- | --- | --- |
| Release 1: Concepção | — | Proposta neste README (aprovação do tema em sala) |
| Release 2: Fundação | [`v0.2`](https://github.com/eigabycastro/kultiva/tree/v0.2) | Telas em React com layout base e navegação. A API, o login e o primeiro CRUD foram entregues junto com a `v0.3` (veja a observação na Release 2) |
| Release 3: Funcionalidades | [`v0.3`](https://github.com/eigabycastro/kultiva/tree/v0.3) | API Express + Prisma, autenticação por perfil, CRUDs, regra de negócio e telas integradas |
| Release 4: Versão final | [`v1.0`](https://github.com/eigabycastro/kultiva/tree/v1.0) | Todas as telas com dados reais, produto novo, calendário, previsão e filtros |
| Correções pós-entrega | [`v1.0.1`](https://github.com/eigabycastro/kultiva/tree/v1.0.1) | Só correção de bugs: CORS em produção, rotas do React Router ao recarregar a página e `ErrorBoundary` |

=======
>>>>>>> Stashed changes
### Release 1: Concepção

| Requisito | Situação | Onde está |
| --- | :---: | --- |
| Equipe e papéis definidos | ✅ | [Equipe](#equipe) |
| Problema, público-alvo e nome | ✅ | [O problema](#o-problema) · [Público-alvo](#público-alvo) |
| Backlog em histórias de usuário | ✅ | [Backlog](#backlog-histórias-de-usuário) |
| Checklist dos requisitos e extras (≥ 8 pontos) | ✅ | Esta seção e [Pontos de complexidade](#pontos-de-complexidade) |
| Tecnologias escolhidas e justificadas | ✅ | [Tecnologias e por que foram escolhidas](#tecnologias-e-por-que-foram-escolhidas) |
| Esboço das telas e modelo de dados (DER) | ✅ | Protótipo no Figma ([Telas](#telas)) · [DER](#modelo-de-dados) |
| Repositório Git e quadro de tarefas | ✅ | Este repositório · quadro em [Equipe](#equipe) |

### Release 2: Fundação

| Requisito | Situação | Onde está |
| --- | :---: | --- |
| Front, back e banco integrados | ✅ | React → API Express → Prisma → PostgreSQL (Supabase) |
| Todas as entidades e relacionamentos | ✅ | [Modelo de dados](#modelo-de-dados) |
| Cadastro, login e logout com senha em hash | ✅ | `bcrypt` + JWT ([Segurança](#segurança)) |
| Primeiro CRUD completo (tela → API → banco) | ✅ | Propriedades e ofertas do produtor |
| Layout base e navegação | ✅ | Sidebar no computador, navegação inferior no celular |
| Deploy inicial | ✅ | [Deploy](#deploy) |
<<<<<<< Updated upstream
| Tag `v0.2` | ⚠️ | A tag existe, mas marca só o front (telas e navegação). A integração com a API, o login e o primeiro CRUD foram commitados junto com a Release 3 e estão na `v0.3` |
=======
>>>>>>> Stashed changes

### Release 3: Funcionalidades

| Requisito da release | Situação | Onde está |
| --- | :---: | --- |
| CRUDs obrigatórios e relacionamentos | ✅ | **Propriedade**, **Oferta** e **Procura-se (Demanda)** completos pela interface; Pedido, Mensagem, Notificação, Favorito e cadastro de produto novo também. 1:N e N:N no [modelo de dados](#modelo-de-dados) |
| Perfis de acesso e rotas protegidas no back-end | ✅ | JWT + middleware `permitir('PRODUTOR')` em cada rota ([server/src/middleware/auth.js](server/src/middleware/auth.js)); o front também bloqueia rotas por perfil |
| Regra de negócio principal | ✅ | Fluxo de status do pedido com baixa atômica de estoque ([server/src/services/pedidos.js](server/src/services/pedidos.js)) + match do Procura-se ([server/src/services/match.js](server/src/services/match.js)) |
| Busca/filtro e paginação | ✅ | Ofertas (texto, categoria, preço, distância, colheita, orgânico, ordenação), pedidos (status, texto, período), demandas, notificações e usuários, todos paginados |
| As 8 telas mínimas | ✅ | 20 telas, todas com dados reais da API ([lista](#telas)) |
| Metade dos pontos de complexidade | ✅ | 6 de 12 pontos ([tabela](#pontos-de-complexidade)) |
| Demonstração ao vivo + tag `v0.3` | ✅ | [Roteiro da demonstração](#roteiro-da-demonstração) |

### Release 4: Versão final

| Requisito | Situação | Onde está |
| --- | :---: | --- |
| Todos os pontos de complexidade (≥ 8) | ✅ | 9 de 12 pontos ([tabela](#pontos-de-complexidade)) |
| Validações e erros revisados, sem tela de erro do servidor | ✅ | Zod em todas as entradas, erros do Prisma traduzidos em mensagens ([errors.js](server/src/middleware/errors.js)), avisos em linha nas telas e [ErrorBoundary](src/components/ErrorBoundary.jsx) para falhas inesperadas |
<<<<<<< Updated upstream
| Versão final publicada na URL pública | ✅ | [kultiva-two.vercel.app](https://kultiva-two.vercel.app/) · [Deploy](#deploy) |
| Dados de demonstração e um usuário por perfil | ✅ | [Contas de demonstração](#contas-de-demonstração) |
| README final com "Uso de IA" | ✅ | [Uso de IA](#uso-de-ia) |
| Tag `v1.0` | ✅ | [`v1.0`](https://github.com/eigabycastro/kultiva/tree/v1.0); as correções de bug depois dela estão na [`v1.0.1`](https://github.com/eigabycastro/kultiva/tree/v1.0.1) |
=======
| Versão final publicada na URL pública | ✅ | [Deploy](#deploy) |
| Dados de demonstração e um usuário por perfil | ✅ | [Contas de demonstração](#contas-de-demonstração) |
| README final com "Uso de IA" | ✅ | [Uso de IA](#uso-de-ia) |
| Tag `v1.0` | ✅ | Tag no GitHub |
>>>>>>> Stashed changes

### Pontos de complexidade

| Funcionalidade | Pontos | Situação | Onde aparece |
| --- | :---: | :---: | --- |
| Layout responsivo | 1 | ✅ | Abaixo de 768px a sidebar vira navegação inferior e as tabelas viram cards |
| Documentação da API (Swagger) | 1 | ✅ | [kultiva-api.onrender.com/docs](https://kultiva-api.onrender.com/docs) (local: `http://localhost:3333/docs`) |
| Dashboard com gráficos | 2 | ✅ | Vendas por semana, mais vendidos, KPIs do mês ([Dashboard.jsx](src/pages/produtor/Dashboard.jsx)) |
| Integração com API externa | 2 | ✅ | ViaCEP preenche o endereço no cadastro e nas propriedades; coordenadas + distância (Haversine) priorizam a região |
<<<<<<< Updated upstream
| CI/CD com deploy automático | 3 | ✅ | GitHub Actions roda lint, build e testes com PostgreSQL; a cada push na `main` a Vercel publica o front e o Render publica a API ([Deploy](#deploy)) |
=======
| CI/CD com deploy automático | 3 | ✅ | GitHub Actions roda lint, build e testes com PostgreSQL; a cada push na `main` a Vercel publica o front e a API e aplica as migrations no Supabase ([Deploy](#deploy)) |
>>>>>>> Stashed changes
| Tempo real com WebSocket | 3 | ⏳ | O chat já grava no banco e atualiza a cada 5 s; o Socket.IO entra na Release 4 |
| **Concluído** | **9 / 12** | | |

## Como rodar

**Pré-requisito:** Node.js 22 ou mais novo. O banco de produção é o **Supabase** (PostgreSQL): basta colocar a string do *Session pooler* no `DATABASE_URL` do `server/.env` e pular o passo 3. Para trabalhar offline, o projeto também sobe um Postgres local via npm (`embedded-postgres`).

```bash
# 1. dependências (front e API)
npm install
npm run api:install

# 2. variáveis da API
cp server/.env.example server/.env      # troque o JWT_SECRET

# 3. banco local — deixe este terminal aberto
npm run api:db

# 4. em outro terminal: cria as tabelas e os dados de demonstração
npm run api:setup

# 5. sobe a API (porta 3333) e, em outro terminal, o front (porta 5173)
npm run api
npm run dev
```

Abra **http://localhost:5173**. A documentação da API fica em **http://localhost:3333/docs**.

> Para recomeçar a demonstração do zero, rode `npm --prefix server run db:seed`: ele apaga os dados de exemplo e cria tudo de novo.

### Contas de demonstração

Todas com a senha **`kultiva123`**. Na tela de login há atalhos para preencher cada uma.

| Perfil | E-mail | O que ver |
| --- | --- | --- |
| Produtor | `joao@sitioboavista.com.br` | Sítio Boa Vista: 2 propriedades, 7 ofertas, 2 pedidos esperando resposta |
| Varejista | `compras@mercadomais.com.br` | Mercado Mais: busca, favoritos, demandas Procura-se e pedidos |
| Administrador | `admin@kultiva.com.br` | Moderação de usuários (há uma conta bloqueada de exemplo) |

## Roteiro da demonstração

Leva uns 10 minutos e passa pelos principais requisitos.

1. **Rotas protegidas.** Abra `/produtor` sem login e veja o redirecionamento para `/login`. Em `/docs`, chame `GET /api/ofertas` sem token e veja o `401`.
2. **Varejista busca.** Entre como *Mercado Mais* e abra **Buscar produtos**. Mude o raio de 30 para 10 km, filtre por "Legumes" e preço máximo de 5,50, ordene por menor preço e passe para a página 2.
3. **Faz o pedido.** Abra *Alface crespa · Sítio Boa Vista*, escolha 100 maços, inclua tomate do mesmo produtor e clique em **Fazer pedido**. O pedido fica **pendente**.
4. **Bloqueio de estoque.** Na mesma tela, o seletor não passa do disponível. Pelo Swagger, um `POST /api/pedidos` acima do estoque devolve `409 Estoque insuficiente`.
5. **Produtor aceita.** Saia e entre como *João*. O sino mostra o novo pedido. Em **Pedidos**, clique em **Aceitar**: o estoque cai na hora em **Meus produtos**.
6. **Concorrência.** Se dois pedidos somam mais que o estoque, o segundo aceite é recusado com `409` e nada é baixado.
7. **CRUDs do produtor.** Em **Propriedades**, cadastre uma propriedade nova digitando só o CEP (ViaCEP preenche a cidade). Em **Meus produtos**, crie, edite, pause e exclua uma oferta.
8. **Chat e produto novo.** Na mesma oferta, clique em **Negociar com o produtor** e mande uma mensagem; entre como João e responda pela tela **Negociações**. Depois, em **Cadastrar oferta**, escolha **Outro produto** e publique "Pimentão vermelho".
9. **Procura-se.** Como varejista, publique "200 kg de Banana prata até R$ 4,50". A tela mostra quantos produtores compatíveis existem antes de publicar, e eles recebem a notificação.
10. **Administrador.** Entre como admin, bloqueie um varejista e tente logar com ele: acesso negado.

## Regra de negócio

O ciclo de vida do pedido controla o estoque.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> PENDENTE: varejista faz o pedido
    PENDENTE --> ACEITO: produtor aceita (baixa o estoque)
    PENDENTE --> RECUSADO: produtor recusa
    PENDENTE --> CANCELADO: varejista cancela
    ACEITO --> ENTREGUE: produtor marca entregue
    ACEITO --> CANCELADO: cancelamento (devolve o estoque)
    ENTREGUE --> [*]
```

- **Ao criar** ([criarPedido](server/src/services/pedidos.js)): o sistema recusa quantidade acima do disponível ou abaixo do pedido mínimo, oferta pausada ou esgotada, e itens de produtores diferentes no mesmo pedido.
- **Ao aceitar** ([mudarStatus](server/src/services/pedidos.js)): numa transação, cada item faz um `UPDATE ... WHERE quantidadeDisponivel >= quantidade`. Se outro pedido levou o estoque antes, nada é baixado e a API responde `409`. Oferta que chega a zero vira **ESGOTADA**.
- **Ao cancelar um pedido aceito:** o estoque volta e a oferta é reativada.
- **Cada transição notifica a outra parte**, e cada perfil só vê as ações que pode executar (o campo `acoes` do pedido).

**Match do Procura-se** ([match.js](server/src/services/match.js)): quando o varejista publica uma demanda, o sistema procura ofertas ativas do mesmo produto, com estoque, preço até o máximo informado e propriedade dentro do raio. Cada produtor compatível recebe uma notificação. O caminho inverso também vale: quando uma oferta é publicada, os varejistas com demanda compatível são avisados.

## Modelo de dados

```mermaid
erDiagram
    USUARIO ||--o{ PROPRIEDADE : "produtor possui"
    PROPRIEDADE ||--o{ OFERTA : publica
    PRODUTO ||--o{ OFERTA : "é ofertado em"
    USUARIO ||--o{ PEDIDO : "varejista faz"
    USUARIO ||--o{ PEDIDO : "produtor recebe"
    PEDIDO ||--|{ ITEM_PEDIDO : contém
    OFERTA ||--o{ ITEM_PEDIDO : "aparece em"
    USUARIO ||--o{ DEMANDA : "varejista publica"
    PRODUTO ||--o{ DEMANDA : "é procurado em"
    USUARIO ||--o{ NOTIFICACAO : recebe
    USUARIO ||--o{ FAVORITO : salva
    USUARIO ||--o{ MENSAGEM : "envia e recebe"
    OFERTA ||--o{ MENSAGEM : "é negociada em"
    OFERTA ||--o{ FAVORITO : "é salva em"

    USUARIO {
        int id
        string email
        string perfil
        float latitude
        float longitude
        boolean bloqueado
    }
    PROPRIEDADE {
        int id
        string nome
        string cep
        float latitude
        float longitude
        int raioEntregaKm
    }
    OFERTA {
        int id
        decimal preco
        int quantidadeTotal
        int quantidadeDisponivel
        date dataColheita
        string status
    }
    PEDIDO {
        int id
        string status
        decimal total
        date dataEntrega
    }
    ITEM_PEDIDO {
        int quantidade
        decimal precoUnitario
    }
    DEMANDA {
        int id
        int quantidade
        decimal precoMaximo
        date prazo
        int raioKm
        string status
    }
```

- **1:N:** Produtor → Propriedades → Ofertas; Varejista → Pedidos; Varejista → Demandas.
- **N:N:** Pedido ↔ Oferta pela tabela **ItemPedido** (quantidade e preço negociado). Varejista ↔ Oferta pela tabela **Favorito**. Usuário ↔ Usuário pela tabela **Mensagem** (chat).
- Schema completo em [server/prisma/schema.prisma](server/prisma/schema.prisma).

## API

REST em `/api`, documentada com Swagger em **`/docs`** (com botão *Authorize* para testar com o token). Principais rotas:

| Recurso | Rotas | Perfil |
| --- | --- | --- |
| Autenticação | `POST /auth/cadastro` · `POST /auth/login` · `POST /auth/logout` · `GET/PUT/DELETE /auth/me` | público / logado |
| CEP | `GET /cep/:cep` (ViaCEP + coordenadas) | público |
| Produtos | `GET /produtos` · `POST /produtos` (produto que não está no catálogo) | logado |
| Propriedades | `GET POST /propriedades` · `GET PUT DELETE /propriedades/:id` | Produtor |
| Ofertas | `GET /ofertas` (busca paginada) · `GET /ofertas/minhas` · `POST` · `PUT/DELETE /:id` · `PATCH /:id/status` | Produtor (CRUD) · todos (busca) |
| Pedidos | `GET /pedidos` (histórico paginado) · `POST /pedidos` · `PATCH /pedidos/:id/status` | Varejista cria · Produtor aceita, recusa, entrega |
| Procura-se | `GET POST /demandas` · `GET /demandas/previa` · `PUT/DELETE /:id` · `PATCH /:id/status` | Varejista (CRUD) · Produtor (vê as da região) |
| Chat | `GET /mensagens/conversas` · `GET /mensagens/:usuarioId` · `POST /mensagens/:usuarioId` | Produtor e Varejista |
| Planejamento | `GET /calendario?mes=` · `GET /previsao?produtoId=` | Produtor |
| Notificações | `GET /notificacoes` · `GET /nao-lidas` · `PATCH /lidas` · `PATCH /:id/lida` · `DELETE /:id` | logado |
| Favoritos | `GET /favoritos` · `POST/DELETE /favoritos/:ofertaId` | Varejista |
| Dashboard | `GET /dashboard` | Produtor, Varejista |
| Administração | `GET /admin/resumo` · `GET /admin/usuarios` · `PATCH /admin/usuarios/:id/bloqueio` | Admin |

Listas paginadas sempre respondem `{ data, page, pageSize, total, totalPages }`. Erros respondem `{ error, details: [{ campo, mensagem }] }`, e o front mostra cada mensagem embaixo do campo certo.

## Segurança

- **Senhas** com hash `bcrypt`. O login devolve a mesma mensagem para e-mail inexistente ou senha errada.
- **JWT** com expiração (`JWT_EXPIRES_IN`). A cada requisição, a API confere se o usuário ainda existe e não está bloqueado.
- **Três perfis** checados no back-end com `permitir(...)`, além da conferência de dono: ninguém edita a oferta, a propriedade ou a demanda de outra pessoa.
- **Validação com Zod** em todo corpo e query, com mensagens em português.
- **Prisma** com queries parametrizadas (proteção contra SQL Injection).
- **Helmet**, CORS restrito por `CORS_ORIGIN` e limite de tentativas no login e no cadastro (`express-rate-limit`).
- **Segredos** em `server/.env`, fora do Git (há um `.env.example` de modelo).

## Telas

As telas foram desenhadas antes do código no Figma (**Kultiva — UI Design**), em versão para computador e para celular, e depois implementadas em React seguindo o mesmo design system (cores, tipografia Plus Jakarta Sans, componentes).

- **Protótipo no Figma:** ✏️ *colar o link de visualização aqui*

| # | Tela | Perfil | Rota | Dados |
| --- | --- | --- | --- | :---: |
| 01 | Login (com atalhos das contas de demonstração) | Todos | `/login` | API |
| 02 | Cadastro em 2 passos com CEP | Todos | `/cadastro` | API |
| 03 | Visão geral: KPIs, vendas por semana, Procura-se da região | Produtor | `/produtor` | API |
| 04 | Meus produtos: estoque em tempo real, pausar, excluir | Produtor | `/produtor/produtos` | API |
| 05 | Cadastrar / editar oferta | Produtor | `/produtor/produtos/nova` · `/:id` | API |
| 06 | Propriedades (CRUD com CEP) | Produtor | `/produtor/propriedades` | API |
| 07 | Procura-se da região (compatíveis, urgentes) | Produtor | `/produtor/procura-se` | API |
| 08 | Notificações | Produtor e Varejista | `/…/notificacoes` | API |
| 09 | Início do varejista | Varejista | `/varejista` | API |
| 10 | Buscar produtos (filtros + paginação) | Varejista | `/varejista/buscar` | API |
| 11 | Detalhe da oferta e pedido com vários itens | Varejista | `/varejista/produto/:id` | API |
| 12 | Minhas demandas Procura-se | Varejista | `/varejista/procura-se` | API |
| 13 | Publicar / editar Procura-se com prévia do match | Varejista | `/varejista/procura-se/nova` · `/:id` | API |
| 14 | Histórico de pedidos com ações | Produtor e Varejista | `/…/pedidos` | API |
| 15 | Favoritos | Varejista | `/varejista/favoritos` | API |
| 16 | Perfil e configurações | Todos | `/…/perfil` | API |
| 17 | Administração de usuários | Admin | `/admin/usuarios` | API |
| 18 | Negociação (chat) com a oferta negociada | Produtor e Varejista | `/…/negociacoes` | API |
| 19 | Calendário de safra (colheitas, fim de ofertas, entregas) | Produtor | `/produtor/calendario` | API |
| 20 | Previsão de preço (tendência das vendas + dicas) | Produtor | `/produtor/previsao` | API |
| — | Planos | Todos | `/…/planos` | conteúdo fixo |

<table>
  <tr>
    <td><img src="docs/img/buscar.jpg" alt="Busca de produtos com filtros de raio, colheita, preço e paginação" /></td>
    <td><img src="docs/img/pedidos.jpg" alt="Histórico de pedidos com botões de aceitar, recusar e marcar entregue" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Busca com filtro por distância e paginação</sub></td>
    <td align="center"><sub>Pedidos: aceitar baixa o estoque</sub></td>
  </tr>
  <tr>
    <td><img src="docs/img/admin.jpg" alt="Administração de usuários com busca, filtros e bloqueio" /></td>
    <td><img src="docs/img/login.jpg" alt="Tela de login com contas de demonstração" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Administração de usuários</sub></td>
    <td align="center"><sub>Login</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/img/mobile-buscar.jpg" alt="Busca no celular" width="240" />
  &nbsp;&nbsp;
  <img src="docs/img/mobile-pedidos.jpg" alt="Pedidos no celular" width="240" />
</p>

## Estrutura do projeto

```
kultiva/
├── src/                       # Front-end React + Vite
│   ├── api/client.js          # fetch com token JWT e erros padronizados
│   ├── auth/AuthContext.jsx   # sessão, login/logout e <RequireAuth perfis={…}>
│   ├── components/            # design system (ui, cards, Feedback, layout)
│   ├── hooks/                 # useApi, useQueryState (filtros na URL), useUnsavedChanges
│   └── pages/                 # produtor/, varejista/, admin/ e telas compartilhadas
├── server/                    # API Express + Prisma
│   ├── prisma/                # schema, migrations e seed de demonstração
│   ├── src/
│   │   ├── routes/            # uma rota por recurso
│   │   ├── services/          # regras de negócio (pedidos, match, notificações)
│   │   ├── middleware/        # autenticação, perfis, validação, erros
│   │   ├── lib/               # Prisma, CEP, geolocalização, paginação, schemas Zod
│   │   └── docs/openapi.js    # documentação Swagger
│   └── tests/                 # Vitest + Supertest
├── docs/img/                  # capturas usadas neste README
└── .github/workflows/ci.yml   # lint, build e testes a cada push
```

## Tecnologias e por que foram escolhidas

| Camada | Tecnologia | Por quê |
| --- | --- | --- |
| Front-end | React 19 + Vite + React Router | Componentes reaproveitáveis para um design system com mais de 20 telas; o Vite deixa o desenvolvimento rápido e o React Router separa as áreas de cada perfil. Também é o que a equipe já conhecia |
| Ícones | lucide-react | Ícones leves e consistentes, importados um a um |
| Back-end | Node.js + Express 5 | Mesma linguagem do front (JavaScript), o que deixa todos os integrantes lerem e mexerem no código todo; o Express é simples e tem muito material de estudo |
| Banco | PostgreSQL (Supabase) | Os dados são relacionais (usuário → propriedade → oferta → pedido) e a regra principal precisa de transação para baixar o estoque sem vender duas vezes. O Supabase oferece PostgreSQL gerenciado e gratuito |
| ORM | Prisma | Schema legível que vira o DER, migrations versionadas no Git e queries parametrizadas, que evitam SQL Injection |
| Autenticação | JWT + bcrypt | O JWT funciona sem sessão no servidor (importante na Vercel serverless); o bcrypt guarda a senha em hash com salt |
| Validação | Zod | As mesmas regras validam a entrada e geram as mensagens de erro por campo que aparecem nos formulários |
| Documentação | Swagger (OpenAPI 3) | Documenta e permite testar a API pelo navegador, em `/docs` |
| Testes | Vitest + Supertest | Testam a API de ponta a ponta contra um PostgreSQL de verdade |
<<<<<<< Updated upstream
| CI/CD | GitHub Actions + Vercel + Render | O Actions roda lint, build e testes a cada push; Vercel e Render publicam sozinhos a cada push na `main` |
| Hospedagem | Vercel (front) + Render (API) | Planos gratuitos com HTTPS automático; o Render roda a API como servidor Node comum, sem limite de tempo de função serverless |
=======
| CI/CD | GitHub Actions + Vercel | O Actions roda lint, build e testes a cada push; a Vercel publica sozinha a cada push na `main` |
| Hospedagem | Vercel | Plano gratuito, HTTPS automático e o mesmo serviço para front e API |
>>>>>>> Stashed changes

## Testes e CI

```bash
npm test          # roda os testes da API (precisa do banco rodando)
npm run lint      # oxlint no front
```

Os 27 testes cobrem:

- o fluxo de status;
- o bloqueio de pedido acima do estoque;
- a baixa e a devolução de estoque;
- a concorrência entre dois aceites;
- as permissões por perfil;
- o bloqueio pelo admin;
- a validação;
- a paginação;
- o match do Procura-se;
- o chat (não lidas, permissões) e o cadastro de produto novo;
- o acesso ao calendário e à previsão.

O workflow [ci.yml](.github/workflows/ci.yml) roda lint e build do front e os testes da API contra um PostgreSQL de verdade a cada push na `main` e em cada pull request.

## Deploy

<<<<<<< Updated upstream
| Parte | Onde roda | URL pública |
| --- | --- | --- |
| Front (React + Vite) | Vercel | **https://kultiva-two.vercel.app** |
| API (Express) | Render | **https://kultiva-api.onrender.com** · Swagger em [`/docs`](https://kultiva-api.onrender.com/docs) · saúde em [`/api/health`](https://kultiva-api.onrender.com/api/health) |
| Banco (PostgreSQL) | Supabase | — |

Os dois serviços estão ligados ao repositório do GitHub: cada push na `main` publica o front e a API.

| Serviço | Root Directory | Variáveis de ambiente |
| --- | --- | --- |
| Front (Vercel) | `.` (raiz, preset Vite) | `VITE_API_URL=https://kultiva-api.onrender.com` (sem `/` no final) |
| API (Render) | `server` | `DATABASE_URL` (Supabase *Session pooler* + `?connect_timeout=30`), `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN=https://kultiva-two.vercel.app` |

- O front tem rewrite para `index.html` ([vercel.json](vercel.json)), então recarregar qualquer rota do React Router (ex.: `/login`) funciona.
- No plano gratuito, o Render "dorme" a API depois de alguns minutos sem uso, e a primeira requisição leva uns 50 s. **Antes de uma demonstração, abra [`/api/health`](https://kultiva-api.onrender.com/api/health)** e espere responder `{"ok":true}`.
- Alternativa: a API também roda como função serverless na Vercel ([server/api/index.js](server/api/index.js) + [server/vercel.json](server/vercel.json)), com o build `npm run vercel-build` gerando o Prisma Client e aplicando as migrations. Nesse caso, acrescente `&connection_limit=1` ao `DATABASE_URL`.
=======
Dois projetos na Vercel ligados ao mesmo repositório do GitHub. Cada push na `main` publica os dois sozinhos.

| Projeto | Root Directory | Variáveis de ambiente |
| --- | --- | --- |
| API | `server` | `DATABASE_URL` (Supabase *Session pooler* + `?connect_timeout=30&connection_limit=1`), `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` (URL do front) |
| Front | `.` (raiz, preset Vite) | `VITE_API_URL` (URL da API, sem `/` no final) |

- A API roda como função serverless ([server/api/index.js](server/api/index.js)) e o build (`npm run vercel-build`) gera o Prisma Client e aplica as migrations pendentes no Supabase.
- A função fica na região `pdx1` (Oregon), a mesma do banco (`us-west-2`), para responder mais rápido.
- O front tem rewrite para `index.html` ([vercel.json](vercel.json)), então recarregar qualquer rota do React Router funciona.
>>>>>>> Stashed changes

## Uso de IA

A equipe usou IA como apoio ao desenvolvimento. Todo código gerado ou sugerido foi lido, testado e ajustado por um integrante antes de entrar no repositório, e as decisões de produto (problema, público, backlog e regras de negócio) são da equipe.

| Ferramenta | Onde ajudou | Como validamos |
| --- | --- | --- |
| Claude Code (Anthropic), dentro do VS Code | Diagnóstico da conexão com o Supabase (tempo de conexão do Prisma e formato da `DATABASE_URL`) e alinhamento das migrations com o banco já criado | `prisma migrate status` sem pendências e login testado na aplicação |
| Claude Code | Configuração do deploy na Vercel (API como função serverless, migrations no build, rewrites do React Router) | Build do front, chamada da função com Supertest (login 200, rota protegida 401) e teste na URL pública |
| Claude Code | `ErrorBoundary` no front, para nenhuma falha inesperada virar tela branca | Lint e build sem erros |
| Claude Code | Revisão dos requisitos das releases e redação de partes deste README (backlog, justificativa das tecnologias, checklist) | Revisado pela equipe e comparado com o código |

**O que aprendemos:** a IA acelera tarefas de configuração e diagnóstico, mas erra quando não tem contexto. Por isso pedimos sempre explicação do que foi mudado e conferimos com testes antes de aceitar.

## Equipe

| Integrante | Papel |
| --- | --- |
| Gabrielly | Front-end: telas em React, design system e integração com a API |
| Rian | Product Owner: backlog, priorização e validação com usuários |
| Eduardo Leite | Back-end: APIs, regras de negócio e autenticação |
| Bruno | Banco de dados e deploy: modelagem, persistência e CI/CD |

Fluxo de trabalho: uma branch por funcionalidade, pull request revisado por outro integrante e uma tag por release (`v0.2`, `v0.3`, `v1.0`).

- **Quadro de tarefas:** ✏️ *colar o link do GitHub Projects / Trello aqui*

## Próximos passos

Depois da v1.0, só correção de bugs. Ideias para uma próxima versão:

- [ ] Chat em tempo real com WebSocket (US11), hoje atualizado a cada 5 s
- [ ] Recuperação de senha por e-mail (US19)
- [ ] Previsão de preço com IA, treinada na mesma série de pedidos que a projeção atual usa
- [ ] Integração de métricas e indicadores agrícolas via API AGROBR para enriquecer a precificação e a previsão de preços

### Integração de dados de mercado (CEPEA e AGROBR)

A equipe tem interesse em integrar a API externa do **CEPEA** (Centro de Estudos Avançados em Economia Aplicada) para trazer indicadores oficiais e referências de preços de mercado diretamente para a plataforma. No entanto, devido ao **custo** de acesso à API comercial do CEPEA, a integração direta não foi viável neste momento.

Como alternativa para evoluir o produto mantendo a sustentabilidade do projeto, a **próxima atualização** adicionará métricas do setor agrícola por meio da **API AGROBR**, permitindo ampliar as informações de apoio ao produtor na hora de precificar suas ofertas.

---

<sub>Fotos de produtos: Wikimedia Commons, licenças livres (créditos em `/creditos`).</sub>
