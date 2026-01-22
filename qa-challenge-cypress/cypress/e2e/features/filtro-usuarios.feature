Scenario: Filtrar usuários pelo nome
  Given que o usuário está na tela de usuários
  When ele digita um nome no campo de busca
  And pressiona a tecla "Enter"
  Then o sistema deve exibir apenas os usuários cujo nome contenha o texto buscado
