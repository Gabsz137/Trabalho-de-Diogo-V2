/* ============================================================
   SISTEMA FAVORITOS E ASSISTIDOS
============================================================ */

function favoritar(id) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    if (!favoritos.includes(id)) favoritos.push(id);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

function assistido(id) {
    let assistidos = JSON.parse(localStorage.getItem("assistidos")) || [];
    if (!assistidos.includes(id)) assistidos.push(id);
    localStorage.setItem("assistidos", JSON.stringify(assistidos));
}

async function mostrarFavoritos() {
    const res = await fetch("produtos.json");
    const dados = await res.json();
    const lista = document.getElementById("lista-favoritos");
    lista.innerHTML = "";

    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos.forEach(id => {
        const f = dados.Produtos[id];
        lista.innerHTML += `
            <div class="card">
                <h3>${f.titulo}</h3>
                <p>${f.categoria}</p>
            </div>
        `;
    });
}

async function mostrarAssistidos() {
    const res = await fetch("produtos.json");
    const dados = await res.json();
    const lista = document.getElementById("lista-assistidos");
    lista.innerHTML = "";

    const assistidos = JSON.parse(localStorage.getItem("assistidos")) || [];

    assistidos.forEach(id => {
        const f = dados.Produtos[id];
        lista.innerHTML += `
            <div class="card">
                <h3>${f.titulo}</h3>
                <p>${f.categoria}</p>
            </div>
        `;
    });
}

/* ============================================================
   NAVEGAÇÃO
============================================================ */

function trocarTela(id) {
    document.querySelectorAll("section, main").forEach(el => el.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");

    if (id === "favoritos") mostrarFavoritos();
    if (id === "assistidos") mostrarAssistidos();
}

document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        trocarTela(link.getAttribute("href").replace("#", ""));
    });
});

/* ============================================================
   CARREGAMENTO AJAX
============================================================ */

let produtosCarregados = false;
let produtosData = [];

$(document).ready(function () {
    $("#carregar").click(function () {
        $("#status").text("Carregando...");
        $("#carregar").hide();

        $.ajax({
            url: "produtos.json",
            method: "GET",
            dataType: "json",

            success: function (data) {
                produtosCarregados = true;
                produtosData = data.Produtos;
                $("#status").text("");
                $("#filtros").removeClass("hidden");

                carregarCategorias(data.Produtos);

                exibirProdutos(data.Produtos);
            },
            error: function () {
                $("#status").text("Erro ao carregar produtos.");
            }
        });
    });
});

/* ============================================================
   EXIBIR PRODUTOS
============================================================ */

function exibirProdutos(lista) {
    let html = "";
    lista.forEach((p, i) => {
        html += `
            <div class="produto">
                <img src="${p.imagem}" width="120">
                <h3>${p.titulo}</h3>
                <p>${p.categoria}</p>
                <p><strong>Duração:</strong> ${p.duracao}</p>
            </div>
        `;
    });

    $("#lista-produtos").html(html);
}

/* ============================================================
   BUSCA (só funciona após carregar!)
============================================================ */

document.getElementById("busca").addEventListener("input", function () {
    if (!produtosCarregados) return;

    const texto = this.value.toLowerCase();
    const cards = document.querySelectorAll("#lista-produtos .produto");
    let achou = false;

    cards.forEach(card => {
        const nome = card.querySelector("h3").textContent.toLowerCase();
        if (nome.includes(texto)) {
            card.style.display = "block";
            achou = true;
        } else {
            card.style.display = "none";
        }
    });

    const msg = document.getElementById("mensagem");
    if (!achou && texto !== "") msg.classList.remove("hidden");
    else msg.classList.add("hidden");
});

/* ============================================================
   CATEGORIAS
============================================================ */

function carregarCategorias(produtos) {
    const select = document.getElementById("categorias");
    let categorias = new Set();

    produtos.forEach(p => categorias.add(p.categoria));

    categorias.forEach(c => {
        select.innerHTML += `<option value="${c}">${c}</option>`;
    });
}

document.getElementById("categorias").addEventListener("change", aplicarFiltros);

function aplicarFiltros() {
    if (!produtosCarregados) return;

    let lista = produtosData;

    const categoria = document.getElementById("categorias").value;
    const texto = document.getElementById("busca").value.toLowerCase();

    if (categoria !== "todas") {
        lista = lista.filter(p => p.categoria === categoria);
    }

    if (texto.trim() !== "") {
        lista = lista.filter(p => p.titulo.toLowerCase().includes(texto));
    }

    lista = aplicarOrdenacao(lista);

    if (lista.length === 0) {
        $("#lista-produtos").html("<p>Nenhum produto encontrado.</p>");
        return;
    }

    exibirProdutos(lista);
}

/* ============================================================
   ORDENAÇÃO
============================================================ */

document.getElementById("ordenar").addEventListener("change", aplicarFiltros);

function aplicarOrdenacao(lista) {
    const ordem = document.getElementById("ordenar").value;

    switch (ordem) {
        case "nome-asc":
            return lista.sort((a, b) => a.titulo.localeCompare(b.titulo));

        case "nome-desc":
            return lista.sort((a, b) => b.titulo.localeCompare(a.titulo));

        case "preco-menor":
            return lista.sort((a, b) => a.preco - b.preco);

        case "preco-maior":
            return lista.sort((a, b) => b.preco - a.preco);

        default:
            return lista;
    }
}
