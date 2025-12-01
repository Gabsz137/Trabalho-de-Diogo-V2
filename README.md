📽️ StreamPLUS – Catálogo de Filmes

Um catálogo interativo de filmes com carregamento dinâmico, busca em tempo real, filtros por categoria, ordenação e gerenciamento de favoritos/assistidos.

📌 Funcionalidades

✔️ 1. Carregar Filmes

Os filmes vêm de um arquivo produtos.json

O botão "Carregar filmes" inicia a aplicação

O botão desaparece após o clique

A área funcional (busca/filtros) só aparece depois de carregar


✔️ 2. Catálogo Dinâmico

Os filmes são exibidos como cards

Cada card contém:

Imagem

Título

Categoria

Botão Favoritar

Botão Assistido


✔️ 3. Busca em Tempo Real

Campo de busca por nome

Filtra enquanto o usuário digita

Só funciona após carregar os filmes

Exibe a mensagem “Nenhum produto encontrado” quando necessário


✔️ 4. Filtros por Categoria

Select com:

Todas as categorias

Terror

Aventura

Animação


Atualiza dinamicamente os filmes exibidos

✔️ 5. Ordenação

Opções disponíveis:

Nome (A–Z)

Nome (Z–A)

Preço (menor → maior)

Preço (maior → menor)


A ordenação também atualiza dinamicamente o catálogo.

✔️ 6. Favoritos e Assistidos

Armazena filmes favoritados e assistidos

Exibe listas separadas

✔️ 7. Layout Responsivo

Arquivo responsive.css

Design que se adapta a celulares, tablets e desktop

Grid inteligente sem espaços vazios

🗂️ Estrutura de arquivos

/meu-projeto
│── index.html
│── style.css
│── responsive.css
│── main.js
│── produtos.js
│── produtos.json
└── /img

🚀 Tecnologias Utilizadas

HTML5

CSS3

JavaScript Vanilla

Fetch API

JSON

Responsividade (media queries)

▶️ Como executar o projeto

1. Baixe ou clone o repositório:

git clone https://github.com/Gabsz137/Trabalho-de-Diogo-V2.git

2. Abra o arquivo:



index.html

no navegador.

> 📌 Não é necessário servidor local — funciona apenas abrindo o arquivo.




---

📝 Observações importantes

produtos.js faz o carregamento do JSON e gera os cards.

main.js controla busca, filtros e ordenação.

O HTML não deve importar JSON ou JS como CSS (corrigido na versão atual).
