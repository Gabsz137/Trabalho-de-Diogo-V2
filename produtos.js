let listaProdutos = [];   // vai guardar os produtos carregados
let produtosCarregados = false;

// ----------------------------
// Carregar produtos do JSON
// ----------------------------
async function carregarProdutos() {
  try {
    const response = await fetch('produtos.json');
    const data = await response.json();

    listaProdutos = data.produtos || data;  
    produtosCarregados = true;

    renderizarProdutos(listaProdutos);

  } catch (erro) {
    console.log("Erro ao carregar JSON:", erro);
  }
}

// ----------------------------
// Criar cards na tela
// ----------------------------
function renderizarProdutos(produtos) {
  const catalogo = document.querySelector('.catalogo');
  const mensagem = document.getElementById("mensagemBusca");

  catalogo.innerHTML = '';

  if (produtos.length === 0) {
    mensagem.textContent = "Nenhum produto encontrado";
    return;
  }

  mensagem.textContent = "";

  produtos.forEach((produto, index) => {
    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.titulo}">
      <h3>${produto.titulo}</h3>
      <p>${produto.categoria}</p>
      <button onclick="favoritar(${index})">Favoritar</button>
      <button onclick="assistido(${index})">Assistido</button>
    `;

    catalogo.appendChild(card);
  });
}

// ----------------------------
// Botão CARREGAR
// ----------------------------
document.getElementById("carregar").addEventListener("click", function () {
  this.style.display = "none";
  carregarProdutos();
});

// ----------------------------
// Sistema de Busca
// ----------------------------
document.getElementById("busca").addEventListener("input", function () {
  if (!produtosCarregados) return;

  const texto = this.value.toLowerCase();

  const filtrados = listaProdutos.filter(p =>
    p.titulo.toLowerCase().includes(texto)
  );

  renderizarProdutos(filtrados);
});

// ----------------------------
// Filtro de Categoria
// ----------------------------
document.getElementById("categoria").addEventListener("change", function () {
  if (!produtosCarregados) return;

  const cat = this.value;

  if (cat === "todas") {
    renderizarProdutos(listaProdutos);
    return;
  }

  const filtrados = listaProdutos.filter(p => p.categoria === cat);

  renderizarProdutos(filtrados);
});

// ----------------------------
// Ordenação
// ----------------------------
document.getElementById("ordenar").addEventListener("change", function () {
  if (!produtosCarregados) return;

  let ordenado = [...listaProdutos];

  if (this.value === "nomeAZ") {
    ordenado.sort((a, b) => a.titulo.localeCompare(b.titulo));
  }

  if (this.value === "precoMenor") {
    ordenado.sort((a, b) => a.preco - b.preco);
  }

  if (this.value === "precoMaior") {
    ordenado.sort((a, b) => b.preco - a.preco);
  }

  renderizarProdutos(ordenado);
});

async function carregarProdutos() {

  const response = await fetch("produtos.json");
  const data = await response.json();

  const filmes = data.Produtos; // << CORRETO

  const catalogo = document.querySelector(".catalogo");
  catalogo.innerHTML = "";

  filmes.forEach((filme, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${filme.imagem}" alt="${filme.titulo}">
      <h3>${filme.titulo}</h3>
      <p>${filme.categoria}</p>
      <button onclick="favoritar(${index})">Favoritar</button>
      <button onclick="assistido(${index})">Assistido</button>
    `;

    catalogo.appendChild(card);
  });

  document.getElementById("areaFuncional").classList.remove("hidden");
}

document.getElementById("carregar").onclick = () => {
  document.getElementById("carregar").style.display = "none";
  carregarProdutos();
};