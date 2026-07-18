class LoginPage {
  elements = {
    tituloLogin: () => cy.get('#login-section > h4'),
    labelUsuario: () => cy.get('label[for="username"]'),
    labelSenha: () => cy.get('label[for="senha"]'),
    campoUsuario: () => cy.get('#username'),
    campoSenha: () => cy.get('#senha'),
    botaoEntrar: () => cy.get('#login-section').contains('Entrar'),
    // O app nunca escreve no <p id="login-error">; o erro real aparece via M.toast().
    toast: () => cy.get('.toast'),
    appSection: () => cy.get('#app-section'),
  };

  visitar() {
    cy.visit('/');
  }

  preencherUsuario(usuario) {
    this.elements.campoUsuario().clear().type(usuario);
  }

  preencherSenha(senha) {
    this.elements.campoSenha().clear().type(senha);
  }

  clicarEntrar() {
    this.elements.botaoEntrar().click();
  }

  realizarLogin(usuario, senha) {
    this.visitar();
    if (usuario) this.preencherUsuario(usuario);
    if (senha) this.preencherSenha(senha);
    this.clicarEntrar();
  }
}

export default new LoginPage();
