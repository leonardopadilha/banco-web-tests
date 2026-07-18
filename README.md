# Banco Web

## Descrição

Projeto web educacional para estudos de teste de software. É uma aplicação de banco simples
(login, transferências entre contas e listagem de transferências) que consome, através de um BFF
(Backend for Frontend) em Node/Express, a API REST **banco-api**.

Este repositório é usado para praticar automação de testes de interface com **Cypress**.

## Pré-requisitos

⚠️ **A API (banco-api) precisa estar em execução para que a aplicação e os testes funcionem.**
Sem ela, tanto o login pelo navegador quanto os testes automatizados vão falhar, já que o BFF
(`app.js`) apenas repassa as chamadas para `API_BASE_URL`.

- Node.js
- A API [banco-api](https://github.com/juliodelimas/banco-api) rodando localmente (ou o Mock
  Server via Mockoon, para os fluxos que ele cobre — ver limitações abaixo)

Se você quiser conhecer os testes da **banco-api** (testes de API/backend), veja
o repositório: **[banco-api-tests](https://github.com/leonardopadilha/banco-api-tests)**.

## Tecnologias Utilizadas

- **Backend (BFF)**: Node.js com Express
- **Mock Server**: Mockoon
- **Frontend**: HTML, CSS (Materialize CSS) e JavaScript
- **Testes E2E**: Cypress
- **Bibliotecas**:
  - [axios](https://axios-http.com/): chamadas HTTP do BFF para a banco-api
  - [dotenv](https://github.com/motdotla/dotenv): configuração de variáveis de ambiente

## Instalação e Configuração

1. Clone este repositório:
   ```bash
   git clone https://github.com/juliodelimas/banco-web.git
   cd banco-web
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:
   ```env
   API_BASE_URL=http://localhost:3000 # URL base da API REST Banco API (ou do Mock Server)
   PORT=4000                          # Porta em que o servidor do BFF será executado
   ```

4. Certifique-se de que a **banco-api** está rodando (real, na porta configurada em
   `API_BASE_URL`) — veja o [repositório da API](https://github.com/juliodelimas/banco-api/).

5. Execute o servidor do BFF:
   ```bash
   npm run server
   ```

6. Execute o servidor de Mock (opcional, alternativa à API real para alguns fluxos):
   ```bash
   npm run mock-server
   ```

7. Abra o navegador e acesse:
   ```
   http://localhost:4000
   ```

## Funcionalidades

### Login
- Autentica um usuário através da API Banco.
- Campos: **Usuário** e **Senha**.

### Realizar Transferência
- Permite realizar transferências entre contas.
- Campos: **Conta Origem**, **Conta Destino**, **Valor** e **Token** (obrigatório apenas para
  valores >= R$ 5.000,00; em ambiente de testes/mocks o valor fixo é `123456`).

### Listagem de Transferências
- Exibe transferências realizadas, com paginação (Página Anterior / Página Atual / Próxima Página).

### Consulta de Contas
- Lista as contas cadastradas no sistema.

## Testes Automatizados (Cypress)

A suíte de testes E2E foi estruturada em camadas para facilitar manutenção e reuso:

```
cypress/
├── fixtures/
│   └── usuarios.json          # Massa de dados de login (usuário válido, inválido, etc.)
├── support/
│   ├── pages/
│   │   ├── LoginPage.js       # Seletores e ações da tela de login
│   │   └── TransferenciaPage.js # Seletores e ações da tela de transferência
│   ├── commands.js            # Custom commands (cy.login, cy.realizarTransferencia)
│   └── e2e.js                 # Configuração global do Cypress
└── e2e/
    └── login.cy.js            # Cenários de login
```

- **fixtures**: concentram massa de dados de teste (nenhuma credencial fica hardcoded nos specs).
- **pages** (Page Object Model): concentram os seletores e as ações de cada tela, isolando o spec
  de detalhes de implementação da UI.
- **commands**: expõem fluxos reutilizáveis entre specs (ex.: `cy.login(usuario, senha)` pode ser
  chamado por qualquer teste que precise de um usuário autenticado, não só pelos testes de login).
- **e2e**: os specs em si, focados em cenário de negócio e asserções.

### Cenários cobertos hoje (`login.cy.js`)

- Exibição da tela de login e dos campos/labels
- Login com credenciais válidas
- Login com o usuário `junior.lima` (autentica normalmente; a restrição dele é só em transferências)
- Login com senha incorreta / usuário inexistente / ambos inválidos
- Login sem usuário / sem senha / sem os dois / apenas com espaços em branco
- Campos não são limpos automaticamente após uma falha de login
- Novo login com sucesso após uma tentativa anterior falhar (sem recarregar a página)
- Envio de caracteres especiais/injeção nos campos, sem quebrar a aplicação

### Como rodar

Com o BFF (`npm run server`) e a banco-api de pé:

```bash
npm run cy              # abre o Cypress Test Runner (modo interativo)
npx cypress run         # roda todos os specs em modo headless
```

### Sobre esta automação

A estrutura de testes deste repositório (fixtures, page objects, custom commands e os cenários de
login) foi construída com o apoio do **Claude Code**, a partir do código-fonte original da
aplicação e das regras de negócio documentadas na **banco-api**.

## Estrutura de Arquivos

```
├── public
│   ├── css
│   │   └── styles.css          # Estilos da aplicação
│   ├── js
│   │   ├── setup.js            # Configuração inicial
│   │   ├── login.js            # Lógica de login
│   │   ├── transferencia.js    # Lógica de transferências
│   │   └── contas.js           # Lógica de contas
│   └── index.html              # Interface principal
├── cypress                     # Testes E2E (ver seção "Testes Automatizados" acima)
├── mocks
│   └── banco-api.json          # Mocks da banco-api criados no Mockoon
├── app.js                      # Servidor Express (BFF)
├── .env                        # Configurações de ambiente (não versionado)
├── package.json                # Configuração do projeto
└── README.md                   # Documentação
```

## Projeto Original / Créditos

Aplicação base criada por **Júlio de Lima** para treinamentos de teste de software
([repositório original](https://github.com/juliodelimas/banco-web)). Este fork é mantido por
**Leonardo Padilha** para prática de automação de testes.

Testes de API/backend da banco-api: [banco-api-tests](https://github.com/leonardopadilha/banco-api-tests).

## Licença

Este projeto é licenciado sob a Licença ISC.
