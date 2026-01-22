Scenario: Recuperação de senha com e-mail válido
  Given que o usuário está na tela de recuperação de senha
  When ele informa um e-mail válido
  And clica no botão "Recuperar"
  Then o sistema deve exibir a mensagem
  "Um link de recuperação foi enviado para seu e-mail."
