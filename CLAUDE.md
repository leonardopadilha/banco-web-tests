# banco-web

Aplicação web educacional para ensino de teste de software (automação E2E). Front-end simples
(Materialize CSS + JS puro) por trás de um BFF (Backend for Frontend) em Express, que consome a
API REST **banco-api** (repo irmão em `../banco-api`, regras de negócio documentadas lá).

## Arquitetura

```
Browser (public/) --fetch--> BFF Express (app.js, porta 4000) --axios--> banco-api (porta 3000)
```

- `app.js`: servidor Express que expõe rotas `/bff/*` e repassa as chamadas para `API_BASE_URL`
  (banco-api real ou o Mockoon), injetando o header `Authorization: Bearer <token>`.
- **O token de autenticação fica em uma variável global no processo do servidor**
  (`tokenAutenticacao` em `app.js`), não em sessão por usuário/cookie. Isso é uma simplificação
  didática: só existe "um usuário logado por vez" no servidor.
- `public/`: front-end estático servido pelo Express (`express.static`).
  - `js/setup.js`: estado global do front (`paginaAtual`, `ultimaPagina`, `contas`).
  - `js/login.js`: login, alterna visibilidade de `#login-section` / `#app-section`.
  - `js/contas.js`: busca contas e popula os `<select>` de origem/destino.
  - `js/transferencia.js`: cria transferência e lista transferências paginadas (5 por página).
- `mocks/banco-api.json`: definição Mockoon para rodar sem a API real. **Atenção**: só mocka
  `POST /login`, `GET /contas` e `GET /transferencias` — não tem `POST /transferencias`, então o
  fluxo de transferência não funciona 100% contra o mock.

## Rotas do BFF

| Rota BFF               | Rota banco-api        | Observação |
|-------------------------|------------------------|------------|
| `POST /bff/login`       | `POST /login`          | guarda o token retornado |
| `POST /bff/transferencia` | `POST /transferencias` | usa token guardado |
| `GET /bff/transferencias` | `GET /transferencias` | `page`/`limit` (default 1/10, front usa limit=5) |
| `GET /bff/contas`       | `GET /contas`          | usa token guardado |

## Regras de negócio (herdadas da banco-api, ver `../banco-api/CLAUDE.md`)

- Login exige `username`/`senha`; credenciais inválidas retornam erro genérico.
- Contas são somente leitura (titular, saldo, status ativa/inativa).
- Transferência: valor mínimo R$ 10,00; valores >= R$ 5.000,00 exigem token adicional (campo
  "Token" no formulário — no ambiente de testes/mocks o valor fixo é `123456`); contas de
  origem/destino devem existir, estar ativas e origem precisa ter saldo suficiente.
- Usuário `junior.lima` não pode criar transferências mesmo autenticado.

## Rodando o projeto

```bash
npm install
npm run server        # BFF em http://localhost:4000 (depende de API_BASE_URL no .env)
npm run mock-server    # opcional: Mockoon em :3000, cobre login/contas/transferencias(GET)
npm run cy              # abre o Cypress Test Runner
```

`.env` (não versionado): `API_BASE_URL` (default `http://localhost:3000`) e `PORT` (default `4000`).
Para testar o fluxo completo (incluindo `POST /transferencias`), rode a **banco-api** real, não o mock.

## Testes (Cypress)

- E2E em `cypress/e2e/*.cy.js`. Hoje só existe `login.cy.js`, cobrindo login com sucesso via
  seletores de UI (`#username`, `#senha`, `#login-section`).
- `cypress.config.js` está no estado padrão gerado pelo `cypress init` — sem `baseUrl` nem
  `setupNodeEvents` customizados; os testes usam URL absoluta (`http://localhost:4000`).
- Sem `npm test` real configurado (script placeholder no `package.json`); a execução de testes é
  via `npm run cy` (interativo) ou `npx cypress run` (headless).
- Existe uma pasta `tests/` vazia na raiz — não usada, provável resquício/planejamento futuro.
- Pré-requisito para rodar os testes: BFF (`npm run server`) e alguma API (`banco-api` real ou
  `npm run mock-server`) precisam estar de pé.

## Coisas a observar ao alterar código

- `contas.js` monta `<option>` via concatenação de HTML (`innerHTML +=`) — diferente do restante
  do front, que usa `createElement`/`innerText` (ver seção "Melhorias Implementadas" do README).
  Se for tocar nesse arquivo, atenção a XSS caso os dados deixem de ser confiáveis.
- O front não trata token expirado/inválido de forma diferenciada — qualquer erro de login mostra
  o mesmo toast genérico, mesmo a banco-api distinguindo esses casos na resposta.
- Não há logout nem re-login: uma vez setado, `tokenAutenticacao` só muda com novo `POST /bff/login`.
