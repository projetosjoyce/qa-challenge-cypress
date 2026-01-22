it('Exclusão de tarefa com sucesso', () => {
  cy.visit('/tarefas')
  cy.contains('Excluir').first().click()
  cy.contains('Confirmar').click()
  cy.contains('Tarefa excluída')
})
