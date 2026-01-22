Feature: Carrinho de compras

Scenario: Remover um produto do carrinho
  Given que o usuário está na página do carrinho
  And existe ao menos um produto no carrinho
  When ele clica em "Remover" no produto "Mouse Gamer"
  Then o contador de itens do carrinho deve mostrar "0"
