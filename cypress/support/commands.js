import LoginPage from './pages/LoginPage';
import TransferenciaPage from './pages/TransferenciaPage';

// Custom command genérico de login, reutilizável em qualquer spec que precise
// de um usuário autenticado (ex.: testes de transferência, contas, etc).
Cypress.Commands.add('login', (usuario, senha) => {
  LoginPage.realizarLogin(usuario, senha);
});

// Custom command genérico de transferência. Assume que o usuário já está
// autenticado (chamar cy.login antes) e recebe os dados do formulário.
Cypress.Commands.add('realizarTransferencia', (dadosTransferencia) => {
  TransferenciaPage.realizarTransferencia(dadosTransferencia);
});
