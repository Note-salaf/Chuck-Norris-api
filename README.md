# 🥋 Chuck Norris Facts (Modular)

Demo: https://note-salaf.github.io/Chuck-Norris-api/

![alt text](./assets/images/screenshot.png)

Aplicação web simples que consome uma API pública para exibir frases aleatórias sobre Chuck Norris.

O projeto foi desenvolvido utilizando apenas HTML, CSS e JavaScript puro, com foco em organização, modularização e uso de funções puras.

---

## 🎯 Objetivo do Projeto

Praticar conceitos fundamentais de frontend moderno:

- Consumo de API com `fetch`
- JavaScript assíncrono (Promises / async-await)
- ES Modules (import/export)
- Separação de responsabilidades
- Uso de funções puras sempre que possível
- Manipulação do DOM
- Estruturação organizada de microprojetos

---

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- API pública de frases do Chuck Norris

---

## 📦 Funcionalidades

- Botão para buscar nova frase
- Exibição dinâmica da frase retornada pela API
- Tratamento básico de erros
- Imagem ilustrativa do Chuck Norris
- Uso de imagem SVG no layout

---

## 📂 Estrutura de Pastas

📦 chuck-norris-facts  
 ┣ 📂 assets  
 ┃ ┣ 📂 images  
 ┃ ┃ ┣ chuck.png  
 ┃ ┃ ┗ icon.svg  
 ┣ 📂 css  
 ┃ ┗ style.css  
 ┣ 📂 js  
 ┃ ┣ api.js  
 ┃ ┣ ui.js  
 ┃ ┗ main.js  
 ┗ index.html  

---

## 🧠 Organização do Código

### 📌 api.js
Responsável apenas pela comunicação com a API.

### 📌 ui.js
Responsável pela manipulação do DOM.

### 📌 main.js
Arquivo principal.
Responsável por:

- Conectar módulos
- Adicionar eventos
- Controlar fluxo da aplicação

---

## 🧪 Princípios Aplicados

- Funções puras sempre que possível
- Separação entre lógica e interface
- Código modular
- Responsabilidade única por arquivo
- Sem uso de frameworks ou bibliotecas externas
- Sem uso de armazenamento local

---

## 🚀 Como Executar

1. Clone o repositório
2. Abra o arquivo `index.html` no navegador

---

## 📚 Aprendizados Esperados

- Entender melhor modularização
- Diferenciar funções puras e impuras
- Trabalhar com código mais organizado
- Pensar como um desenvolvedor profissional, mesmo em projetos pequenos

---

## 🔮 Melhorias Futuras

- Loader visual durante requisição
- Animação ao trocar frase
- Botão para copiar frase
- Modo escuro
- Categoria de frases
- Estrutura MVC

---


Projeto desenvolvido para fins de estudo e prática em JavaScript moderno.
