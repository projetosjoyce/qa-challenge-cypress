# Desafio Técnico – QA | Cypress & BDD

Este repositório foi desenvolvido como parte de um **desafio técnico para a posição de QA**, com foco na **modelagem de cenários de teste**, aplicação de **BDD (Behavior Driven Development)** e exemplos de **automação utilizando Cypress**.

O objetivo principal do projeto é demonstrar **raciocínio de qualidade**, **organização**, **clareza na escrita de cenários** e **boas práticas de automação**, e não apenas a execução dos testes.

---

## 🎯 Objetivo do projeto

- Modelar cenários de teste utilizando **Gherkin (BDD)**
- Demonstrar como esses cenários poderiam ser automatizados
- Aplicar organização e estruturação de projeto de automação
- Evidenciar boas práticas utilizadas por um QA em ambiente real

---

## 🧠 Estratégia adotada

### BDD (Behavior Driven Development)

Os cenários de teste foram escritos em arquivos `.feature`, utilizando **linguagem orientada a negócio**, focando no comportamento esperado do sistema do ponto de vista do usuário final.

Essa abordagem facilita:
- Comunicação entre QA, desenvolvimento e produto
- Clareza na validação das regras de negócio
- Manutenção e evolução dos testes

---

### Automação com Cypress

Os testes automatizados presentes no projeto representam **exemplos de implementação técnica** dos cenários descritos em BDD.

> ⚠️ **Importante:**  
> O desafio não fornece uma aplicação real, ambiente executável, URLs ou massa de dados.  
> Portanto, o foco da automação está na **estrutura, clareza, organização e lógica**, e não na execução real dos testes.

Em um cenário real, esses testes poderiam ser facilmente adaptados para execução em ambiente integrado.

---

## 📁 Estrutura do projeto

```bash
qa-challenge-cypress/
│
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── recuperar-senha.feature
│   │   │   ├── cadastro-usuario.feature
│   │   │   ├── excluir-tarefa.feature
│   │   │   ├── filtro-usuarios.feature
│   │   │   └── remover-produto.feature
│   │   │
│   │   ├── tests/
│   │   │   ├── recuperar-senha.cy.js
│   │   │   ├── cadastro-usuario.cy.js
│   │   │   ├── excluir-tarefa.cy.js
│   │   │   └── filtro-usuarios.cy.js
│   │   │
│   │   └── carrinho/
│   │       └── remover-produto.steps.js
│   │
│   ├── support/
│   │   └── pages/
│   │       └── carrinho.page.js
│   │
│   └── support/e2e.js
│
├── cypress.config.js
├── package.json
├── .gitignore
└── README.md

```

## 🧩 Detalhamento da estrutura do projeto

### 📂 cypress/e2e/features/
Contém os **cenários de teste escritos em BDD (Gherkin)**.

Os cenários são focados no **comportamento do usuário** e nas **regras de negócio**, utilizando uma linguagem clara, objetiva e não técnica.  
Eles são **independentes da implementação**, servindo como base para entendimento funcional e futura automação.

---

### 📂 cypress/e2e/tests/
Contém **exemplos de automação com Cypress**, representando como os cenários modelados em BDD poderiam ser implementados tecnicamente.

- Um arquivo por funcionalidade  
- Código simples, legível e organizado  
- Validações focadas no comportamento esperado do usuário  

---

### 📂 cypress/e2e/carrinho/
Contém a implementação do cenário solicitado utilizando **Cucumber**, conforme especificado no desafio.

- Arquivos de definição de steps (`.steps.js`)  
- Integração com **Page Object**, garantindo melhor organização e reutilização de código  

---

### 📂 cypress/support/pages/
Contém a implementação de **Page Objects**, com o objetivo de:

- Reduzir o acoplamento entre testes e interface  
- Facilitar a manutenção dos testes  
- Centralizar ações e validações da aplicação  

---

### 📄 cypress.config.js
Arquivo de configuração do Cypress, contendo as definições básicas necessárias para o funcionamento do projeto de automação.

---

### 📄 package.json
Responsável pelo **gerenciamento das dependências** utilizadas no projeto de automação.

---

### 📄 .gitignore
Define os arquivos e pastas que não devem ser versionados, como dependências e artefatos gerados durante a execução dos testes.

---

## 🧪 Cenários cobertos

- Recuperação de senha  
- Cadastro de usuário  
- Exclusão de itens  
- Filtro de usuários  
- Remoção de produto do carrinho (BDD com Cucumber)  

---

## 📌 Considerações finais

Este projeto foi estruturado para refletir um **cenário real de trabalho em QA**, priorizando:

- Clareza na comunicação  
- Organização e padronização  
- Boas práticas de automação  
- Facilidade de entendimento para avaliação técnica  

A abordagem adotada demonstra como os testes seriam **pensados, modelados e implementados** em um ambiente real, com aplicação e infraestrutura disponíveis.
