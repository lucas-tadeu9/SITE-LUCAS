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

    // salva no navegador
    localStorage.setItem("dadosUsuario", JSON.stringify(dados));

    mostrarDados(dados);

    alert("Dados salvos com sucesso!");
});


// MOSTRAR DADOS NA TELA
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


// CARREGAR DADOS SALVOS AUTOMATICAMENTE
window.addEventListener("load", function(){

    const dadosSalvos = localStorage.getItem("dadosUsuario");

    if(dadosSalvos){

        const dados = JSON.parse(dadosSalvos);

        // preenche formulário
        document.getElementById("nome").value = dados.nome;
        document.getElementById("cpf").value = dados.cpf;
        document.getElementById("email").value = dados.email;
        document.getElementById("telefone").value = dados.telefone;
        document.getElementById("cep").value = dados.cep;
        document.getElementById("rua").value = dados.rua;
        document.getElementById("numero").value = dados.numero;
        document.getElementById("complemento").value = dados.complemento;
        document.getElementById("bairro").value = dados.bairro;

        // mostra os dados
        mostrarDados(dados);
    }
});


document.getElementById("limpar").addEventListener("click", function(){

    localStorage.removeItem("dadosUsuario");

    location.reload();
});

