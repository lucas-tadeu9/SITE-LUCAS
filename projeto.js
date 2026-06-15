// ADICIONAR ITEM NO CARRINHO
function adicionarAoCarrinho(nome, preco, imagem) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // verifica se o produto já existe
    let produtoExistente = carrinho.find(item => item.nome === nome);

    if (produtoExistente) {

        // aumenta quantidade
        produtoExistente.quantidade++;

    } else {

        // adiciona novo produto
        carrinho.push({
            nome: nome,
            preco: preco,
            imagem: imagem,
            quantidade: 1
        });
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Produto adicionado ao carrinho!");
}


// CARREGAR CARRINHO
function carregarCarrinho() {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    let lista = document.getElementById("lista-carrinho");

    let total = 0;

    lista.innerHTML = "";

    carrinho.forEach((item, index) => {

        total += item.preco * item.quantidade;

        lista.innerHTML += `
            <div class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="info-produto">
                    <h3>${item.nome}</h3>
                    <p>R$ ${item.preco}</p>
                </div>

                <div class="quantidade">
                    <span>Quantidade: ${item.quantidade}</span>
                </div>

                <button onclick="removerItem(${index})">
                    Remover
                </button>

            </div>
        `;
    });

    document.getElementById("total").innerText =
        total.toFixed(2);
}


// REMOVER ITEM
function removerItem(index) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho.splice(index, 1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    carregarCarrinho();
}


// CARREGAR AO ABRIR
window.onload = carregarCarrinho;

// AUMENTAR QUANTIDADE
function aumentarQuantidade(index) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho[index].quantidade++;

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    carregarCarrinho();
}


// DIMINUIR QUANTIDADE
function diminuirQuantidade(index) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    if (carrinho[index].quantidade > 1) {

        carrinho[index].quantidade--;

    } else {

        // remove o item se chegar em 0
        carrinho.splice(index, 1);
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    carregarCarrinho();
}


//

const produtos = [

    {
        nomes: ["alface", "brocolis", "couve flor", "coentro"],
        pagina: "verdura.html"
    },

    {
        nomes: ["abacate", "banana", "kiwi", "mamao", "manga palmer", "morango", "pera", "tomate"],
        pagina: "fruta.html"
    },

    {
        nomes: ["abobrinha", "batata inglesa", "beterraba", "cebola", "chuchu", "milho"],
        pagina: "legume.html"
    },

    {
        nomes: ["cogumelo paris", "shimeji", "shitake"],
        pagina: "cogumelo.html"
    },

    {
        nomes: ["ovo", "ovos", "caipira"],
        pagina: "ovo.html"
    },

    {
        nomes: ["cafe", "chá", "cha", "especial", "organico", "verde"],
        pagina: "cafe_cha.html"
    },

    {
        nomes: ["chocolate", "amargo", "ao leite", "com nozes", "crocante", "importado", "meio amargo"],
        pagina: "chocolate.html"
    },

    {
        nomes: ["queijo", "canastra", "gorgonzola", "defumado", "provolone"],
        pagina: "queijo.html"
    },

    {
        nomes: ["vinho", "rose", "tinto"],
        pagina: "vinho.html"
    }

];

function removerAcentos(texto) {

    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

}

function PesquisarProduto() {

    let pesquisa = document
        .getElementById("campo-pesquisa")
        .value
        .trim()
        .toLowerCase();

    pesquisa = removerAcentos(pesquisa);

    let produtoEncontrado = produtos.find(produto =>

        produto.nomes.some(nome => {

            nome = removerAcentos(nome.toLowerCase());

            return nome.includes(pesquisa);

        })

    );

    if (produtoEncontrado) {

        window.location.href = produtoEncontrado.pagina;

    } else {

        alert("Produto não encontrado!");

    }

}