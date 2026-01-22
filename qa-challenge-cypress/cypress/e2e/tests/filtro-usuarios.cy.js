it('Filtrar usuários pelo nome', () => {
  cy.visit('/usuarios')
  cy.get('#filtro-nome').type('João{enter}')
  cy.contains('João')
})
