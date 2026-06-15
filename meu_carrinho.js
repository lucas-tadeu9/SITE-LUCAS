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
                    <p>R$ ${item.preco.toFixed(2)}</p>
                </div>

                <div class="controle-quantidade">

                    <button class="btn-qtd"
                            onclick="diminuirQuantidade(${index})">
                        -
                    </button>

                    <span>${item.quantidade}</span>

                    <button class="btn-qtd"
                            onclick="aumentarQuantidade(${index})">
                        +
                    </button>

                </div>

                <button onclick="removerItem(${index})">
                    Remover
                </button>

            </div>
        `;
    });

    total += 10;

    // GERA PIX FICTÍCIO
    let codigoPix = gerarPixFicticio();

    // PAGAMENTO
    lista.innerHTML += `

        <div class="pagamento">

            <h2>Forma de Pagamento</h2>

            <label>
                <input type="radio"
                       name="pagamento"
                       value="visa"
                       onchange="mostrarCampos()">
                VISA à Vista
            </label>

            <label>
                <input type="radio"
                       name="pagamento"
                       value="mastercard"
                       onchange="mostrarCampos()">
                MasterCard à Vista
            </label>

            <label>
                <input type="radio"
                       name="pagamento"
                       value="pix"
                       onchange="mostrarCampos()">
                PIX à Vista
            </label>

            <!-- CAMPOS CARTÃO -->
            <div class="campos-cartao" id="campos-cartao">

                <input type="text"
                       id="nome-cartao"
                       placeholder="Nome no cartão">

                <input type="password"
                       id="numero-cartao"
                       placeholder="Número do cartão"
                       maxlength="16">

                <input type="password"
                       id="validade-cartao"
                       placeholder="Validade MM/AA"
                       maxlength="5">

                <input type="password"
                       id="cvv-cartao"
                       placeholder="CVV"
                       maxlength="4">

            </div>

            <!-- PIX -->
            <div class="pix-box" id="pix-box">

                <h3>Pagamento via PIX</h3>

                <p>Escaneie o QR Code fictício:</p>

                <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${codigoPix}"
                    alt="QR Code PIX"
                >

            </div>

            <!-- DADOS DO CLIENTE -->
            <div class="dados-cliente" id="dados-cliente">

                <h2>Dados da Entrega</h2>

                <p><strong>Nome:</strong> <span id="mostrarNomeCompra"></span></p>
                <p><strong>CPF:</strong> <span id="mostrarCpfCompra"></span></p>
                <p><strong>Email:</strong> <span id="mostrarEmailCompra"></span></p>
                <p><strong>Telefone:</strong> <span id="mostrarTelefoneCompra"></span></p>
                <p><strong>CEP:</strong> <span id="mostrarCepCompra"></span></p>
                <p><strong>Rua:</strong> <span id="mostrarRuaCompra"></span></p>
                <p><strong>Número:</strong> <span id="mostrarNumeroCompra"></span></p>
                <p><strong>Complemento:</strong> <span id="mostrarComplementoCompra"></span></p>
                <p><strong>Bairro:</strong> <span id="mostrarBairroCompra"></span></p>

            </div>

            <button class="btn-finalizar"
                    onclick="finalizarCompra()">
                Finalizar Compra
            </button>

        </div>
    `;

    document.getElementById("total").innerText =
        "R$ " + total.toFixed(2);

    // CARREGA DADOS SALVOS DA MINHA CONTA
    carregarDadosConta();
}


// GERAR PIX FICTÍCIO
function gerarPixFicticio(){

    let caracteres =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let pix = "PIX-";

    for(let i = 0; i < 30; i++){

        pix += caracteres.charAt(
            Math.floor(Math.random() * caracteres.length)
        );
    }

    return pix;
}


// MOSTRAR CAMPOS
function mostrarCampos(){

    let pagamento =
        document.querySelector('input[name="pagamento"]:checked').value;

    let camposCartao =
        document.getElementById("campos-cartao");

    let pixBox =
        document.getElementById("pix-box");

    if(pagamento === "visa" || pagamento === "mastercard"){

        camposCartao.style.display = "block";
        pixBox.style.display = "none";

    } else {

        camposCartao.style.display = "none";
        pixBox.style.display = "block";
    }
}


// AUMENTAR QUANTIDADE
function aumentarQuantidade(index){

    let carrinho =
        JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho[index].quantidade++;

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    carregarCarrinho();
}


// DIMINUIR QUANTIDADE
function diminuirQuantidade(index){

    let carrinho =
        JSON.parse(localStorage.getItem("carrinho")) || [];

    if(carrinho[index].quantidade > 1){

        carrinho[index].quantidade--;

    } else {

        carrinho.splice(index, 1);
    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    carregarCarrinho();
}


// REMOVER ITEM
function removerItem(index){

    let carrinho =
        JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho.splice(index, 1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    carregarCarrinho();
}


// CARREGAR DADOS DA MINHA CONTA
function carregarDadosConta(){

    const dadosSalvos =
        localStorage.getItem("dadosUsuario");

    if(dadosSalvos){

        const dados = JSON.parse(dadosSalvos);

        document.getElementById("mostrarNomeCompra").textContent =
            dados.nome || "";

        document.getElementById("mostrarCpfCompra").textContent =
            dados.cpf || "";

        document.getElementById("mostrarEmailCompra").textContent =
            dados.email || "";

        document.getElementById("mostrarTelefoneCompra").textContent =
            dados.telefone || "";

        document.getElementById("mostrarCepCompra").textContent =
            dados.cep || "";

        document.getElementById("mostrarRuaCompra").textContent =
            dados.rua || "";

        document.getElementById("mostrarNumeroCompra").textContent =
            dados.numero || "";

        document.getElementById("mostrarComplementoCompra").textContent =
            dados.complemento || "";

        document.getElementById("mostrarBairroCompra").textContent =
            dados.bairro || "";
    }
}


// FINALIZAR
function finalizarCompra(){

    let pagamentoSelecionado =
        document.querySelector('input[name="pagamento"]:checked');

    if(!pagamentoSelecionado){

        alert("Escolha uma forma de pagamento!");
        return;
    }

    // VERIFICA SE EXISTEM DADOS SALVOS
    const dadosSalvos =
        localStorage.getItem("dadosUsuario");

    if(!dadosSalvos){

        alert("Preencha os dados na página Minha Conta!");
        return;
    }

    const dados = JSON.parse(dadosSalvos);

    // VALIDA DADOS DO CLIENTE
    if(
        dados.nome === "" ||
        dados.cpf === "" ||
        dados.email === "" ||
        dados.telefone === "" ||
        dados.cep === "" ||
        dados.rua === "" ||
        dados.numero === "" ||
        dados.bairro === ""
    ){
        alert("Complete os dados da sua conta!");
        return;
    }

    let forma = pagamentoSelecionado.value;

    // VALIDA CARTÃO
    if(forma === "visa" || forma === "mastercard"){

        let nome =
            document.getElementById("nome-cartao").value;

        let numero =
            document.getElementById("numero-cartao").value;

        let validade =
            document.getElementById("validade-cartao").value;

        let cvv =
            document.getElementById("cvv-cartao").value;

        if(
            nome === "" ||
            numero === "" ||
            validade === "" ||
            cvv === ""
        ){

            alert("Preencha todos os dados do cartão!");
            return;
        }
    }

    // MOSTRA RESUMO DA COMPRA
    alert(
        "Compra finalizada com sucesso!\n\n" +

        "Cliente: " + dados.nome + "\n" +
        "CPF: " + dados.cpf + "\n" +
        "Pagamento: " + forma.toUpperCase()
    );

    // LIMPA CARRINHO
    localStorage.removeItem("carrinho");

    carregarCarrinho();
}


// CARREGAR AO ABRIR
window.onload = carregarCarrinho;


// SALVAR DADOS
document.getElementById("salvar").addEventListener("click", function () {

    const dados = {
        nome: document.getElementById("nome").value,
        cpf: document.getElementById("cpf").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        cep: document.getElementById("cep").value,
        rua: document.getElementById("rua").value,
        numero: document.getElementById("numero").value,
        complemento: document.getElementById("complemento").value,
        bairro: document.getElementById("bairro").value
    };

    localStorage.setItem("dadosUsuario", JSON.stringify(dados));

    mostrarDados(dados);

    alert("Dados salvos com sucesso!");
});


// MOSTRAR DADOS
function mostrarDados(dados){

    document.getElementById("mostrarNome").textContent = dados.nome;
    document.getElementById("mostrarCpf").textContent = dados.cpf;
    document.getElementById("mostrarEmail").textContent = dados.email;
    document.getElementById("mostrarTelefone").textContent = dados.telefone;
    document.getElementById("mostrarCep").textContent = dados.cep;
    document.getElementById("mostrarRua").textContent = dados.rua;
    document.getElementById("mostrarNumero").textContent = dados.numero;
    document.getElementById("mostrarComplemento").textContent = dados.complemento;
    document.getElementById("mostrarBairro").textContent = dados.bairro;
}


// CARREGAR DADOS AUTOMATICAMENTE
window.addEventListener("load", function(){

    const dadosSalvos = localStorage.getItem("dadosUsuario");

    if(dadosSalvos){

        const dados = JSON.parse(dadosSalvos);

        document.getElementById("nome").value = dados.nome;
        document.getElementById("cpf").value = dados.cpf;
        document.getElementById("email").value = dados.email;
        document.getElementById("telefone").value = dados.telefone;
        document.getElementById("cep").value = dados.cep;
        document.getElementById("rua").value = dados.rua;
        document.getElementById("numero").value = dados.numero;
        document.getElementById("complemento").value = dados.complemento;
        document.getElementById("bairro").value = dados.bairro;

        mostrarDados(dados);
    }
});


// LIMPAR DADOS
document.getElementById("limpar").addEventListener("click", function(){

    localStorage.removeItem("dadosUsuario");

    location.reload();
});