describe('Login', () => {
  it('Login com dados válidos deve permitir entrada ao sistema', () => {

    const usuario = "leonardo.padilha"
    const senha = "123456"

    cy.visit('http://localhost:4000/')

    cy.get("#login-section > h4")
      .should("have.text", "Login")

    cy.get(".input-field")
        .parent()
        .get("#username")
        .type(usuario)

    cy.get(".input-field")
        .parent()
        .get("#senha")
        .type(senha)

    cy.get('#login-section')
        .contains('Entrar')
        .click()

    cy.contains("h4", /^\s*Realizar Transferência\s*$/)
      .should("be.visible")
  })
})