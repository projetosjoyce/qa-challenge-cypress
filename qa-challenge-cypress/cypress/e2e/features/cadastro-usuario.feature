Scenario: Cadastro de novo usuário com dados válidos
  Given que o usuário está na tela de cadastro
  When ele preenche o nome, email e senha com dados válidos
  And clica no botão "Cadastrar"
  Then o sistema deve exibir a mensagem "Cadastro realizado com sucesso."
