class TransferenciaPage {
  elements = {
    titulo: () => cy.contains('h4', /^\s*Realizar Transferência\s*$/),
    campoContaOrigem: () => cy.get('#conta-origem'),
    campoContaDestino: () => cy.get('#conta-destino'),
    campoValor: () => cy.get('#valor'),
    campoToken: () => cy.get('#token'),
    botaoTransferir: () => cy.get('#app-section').contains('Transferir'),
    listaTransferencias: () => cy.get('#transferencias-list'),
  };

  // Os <select> de conta ficam ocultos pelo Materialize (ele monta um dropdown
  // próprio por cima), por isso a seleção no <select> original exige { force: true }.
  selecionarContaOrigem(conta) {
    this.elements.campoContaOrigem().select(conta, { force: true });
  }

  selecionarContaDestino(conta) {
    this.elements.campoContaDestino().select(conta, { force: true });
  }

  informarValor(valor) {
    this.elements.campoValor().type(valor);
  }

  informarToken(token) {
    this.elements.campoToken().type(token);
  }

  clicarTransferir() {
    this.elements.botaoTransferir().click();
  }

  realizarTransferencia({ contaOrigem, contaDestino, valor, token } = {}) {
    if (contaOrigem) this.selecionarContaOrigem(contaOrigem);
    if (contaDestino) this.selecionarContaDestino(contaDestino);
    if (valor !== undefined) this.informarValor(valor);
    if (token) this.informarToken(token);
    this.clicarTransferir();
  }
}

export default new TransferenciaPage();
