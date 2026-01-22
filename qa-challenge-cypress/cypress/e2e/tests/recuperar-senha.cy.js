it('Recuperação de senha com e-mail válido', () => {
  cy.visit('/recuperar-senha')
  cy.get('#email-recuperacao').type('usuario@teste.com')
  cy.contains('Recuperar').click()
  cy.contains('Um link de recuperação foi enviado para seu e-mail.')
})
