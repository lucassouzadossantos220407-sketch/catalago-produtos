# Catálogo de Produtos

Aplicação front-end em React que exibe um catálogo de produtos e permite cadastrar novos itens.

## Funcionalidades

- Listagem de produtos em cards
- Carregamento inicial simulado, com a mensagem "Carregando..."
- Cadastro de produtos com nome, preço e descrição obrigatórios

## Tecnologias

- React
- Vite
- CSS

## Conceitos aplicados

- Componentes reutilizáveis com props
- Estado com `useState`
- Ciclo de vida com `useEffect` e `setTimeout`
- Formulário controlado
- Renderização de listas com `.map()`

## Como rodar

É necessário ter o [Node.js](https://nodejs.org) instalado.

```bash
git https://github.com/lucassouzadossantos220407-sketch/catalago-produtos.git
cd catalogo-produtos
npm install
npm run dev
```

Depois, abra no navegador o endereço mostrado no terminal (geralmente `http://localhost:5173`).

## Observação

Os dados são mockados e ficam apenas na memória: ao recarregar a página, os produtos cadastrados são perdidos.