Scenario: Exclusão de tarefa com sucesso
  Given que o usuário está na tela de tarefas
  When ele clica no botão "Excluir" de uma tarefa
  And confirma a exclusão
  Then a tarefa deve ser removida da lista
  And o sistema deve exibir a mensagem "Tarefa excluída"
