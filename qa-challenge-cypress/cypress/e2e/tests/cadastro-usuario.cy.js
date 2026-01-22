it('Cadastro de novo usuário com sucesso', () => {
  cy.visit('/cadastro')
  cy.get('#nome').type('Usuário Teste')
  cy.get('#email').type('usuario@teste.com')
  cy.get('#senha').type('senha123')
  cy.contains('Cadastrar').click()
  cy.contains('Cadastro realizado com sucesso.')
})
