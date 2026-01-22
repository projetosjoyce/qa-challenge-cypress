class CarrinhoPage {

  visitarPaginaDoCarrinho() {
    cy.visit('/carrinho')
  }

  removerProdutoDoCarrinho(nomeProduto, textoBotao) {
    cy.contains(nomeProduto)
      .parent()
      .contains(textoBotao)
      .click()
  }

  verificarContadorDoCarrinho(valorEsperado) {
    cy.get('#contador-carrinho').should('have.text', valorEsperado)
  }

}

export default CarrinhoPage
