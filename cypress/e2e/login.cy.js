import LoginPage from '../support/pages/LoginPage';

const TOAST_ERRO_LOGIN = 'Erro no login. Tente novamente.';

describe('Login', () => {
  beforeEach(function () {
    cy.fixture('usuarios').as('usuarios');
  });

  it('Deve exibir a tela de login ao acessar o sistema', () => {
    cy.visit('/');

    LoginPage.elements.tituloLogin().should('have.text', 'Login');
  });

  it('Deve exibir os campos e labels de usuário e senha', () => {
    cy.visit('/');

    LoginPage.elements.labelUsuario().should('have.text', 'Usuário');
    LoginPage.elements.labelSenha().should('have.text', 'Senha');
    LoginPage.elements.campoUsuario().should('be.visible');
    LoginPage.elements.campoSenha().should('have.attr', 'type', 'password');
  });

  it('Login com dados válidos deve permitir entrada ao sistema', function () {
    const { usuario, senha } = this.usuarios.valido;

    cy.login(usuario, senha);

    cy.contains('h4', /^\s*Realizar Transferência\s*$/).should('be.visible');
    LoginPage.elements.appSection().should('not.have.class', 'hidden');
  });

  it('Login com o usuário junior.lima deve autenticar normalmente (restrição dele é só em transferências)', function () {
    const { usuario, senha } = this.usuarios.juniorLima;

    cy.login(usuario, senha);

    cy.contains('h4', /^\s*Realizar Transferência\s*$/).should('be.visible');
  });

  it('Login com senha incorreta deve exibir erro genérico e permanecer na tela de login', function () {
    const { usuario, senha } = this.usuarios.senhaIncorreta;

    cy.login(usuario, senha);

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
    LoginPage.elements.appSection().should('have.class', 'hidden');
  });

  it('Login com usuário inexistente deve exibir erro genérico e permanecer na tela de login', function () {
    const { usuario, senha } = this.usuarios.usuarioInexistente;

    cy.login(usuario, senha);

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
    LoginPage.elements.appSection().should('have.class', 'hidden');
  });

  it('Login com usuário e senha inválidos deve exibir erro genérico', function () {
    const { usuario, senha } = this.usuarios.usuarioESenhaInvalidos;

    cy.login(usuario, senha);

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
  });

  it('Login sem informar o usuário deve exibir erro genérico', function () {
    const { senha } = this.usuarios.valido;

    cy.login('', senha);

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
  });

  it('Login sem informar a senha deve exibir erro genérico', function () {
    const { usuario } = this.usuarios.valido;

    cy.login(usuario, '');

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
  });

  it('Login sem informar usuário e senha deve exibir erro genérico', () => {
    cy.login('', '');

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
  });

  it('Login com campos preenchidos apenas com espaços em branco deve exibir erro genérico', function () {
    const { usuario, senha } = this.usuarios.apenasEspacos;

    cy.login(usuario, senha);

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
  });

  it('Não deve limpar os campos automaticamente após uma falha de login', function () {
    const { usuario, senha } = this.usuarios.senhaIncorreta;

    cy.login(usuario, senha);

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
    LoginPage.elements.campoUsuario().should('have.value', usuario);
    LoginPage.elements.campoSenha().should('have.value', senha);
  });

  it('Deve permitir um novo login com sucesso após uma tentativa anterior falhar, sem recarregar a página', function () {
    const { usuario, senha } = this.usuarios.senhaIncorreta;
    const { usuario: usuarioValido, senha: senhaValida } = this.usuarios.valido;

    LoginPage.realizarLogin(usuario, senha);
    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);

    LoginPage.preencherUsuario(usuarioValido);
    LoginPage.preencherSenha(senhaValida);
    LoginPage.clicarEntrar();

    cy.contains('h4', /^\s*Realizar Transferência\s*$/).should('be.visible');
  });

  it('Login com caracteres especiais nos campos não deve quebrar a aplicação', () => {
    const usuario = "' OR '1'='1";
    const senha = '<script>alert(1)</script>';

    cy.login(usuario, senha);

    LoginPage.elements.toast().should('contain.text', TOAST_ERRO_LOGIN);
    LoginPage.elements.tituloLogin().should('be.visible');
  });
});
