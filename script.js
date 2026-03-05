document.getElementById("cep").addEventListener("blur" , (evento)=>{
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if (!(cepInformado.length === 8))
        return;

    fetch (`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data =>{
            if(!data.error){
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
            }else{
                alert("CEP nao encontrado");
            }
        })

        .catch(erro => console.error("Erro ao buscar CEP: ", erro));
})

//toggle dark
const botaoCadastro = document.getElementById("botaoCadastrar");
const botaoToggleDark = document.getElementById("toggleDark");

botaoToggleDark.addEventListener("click", (e) => {
    console.log("clique");

    const temaAtual = localStorage.getItem("Tema");
    const novoTema = temaAtual === "dark" ? "light" : "dark";

    document.body.classList.remove("dark", "light");
    document.body.classList.add(novoTema);

    localStorage.setItem("Tema", novoTema);

    botaoToggleDark.textContent =  novoTema === "dark" ? '☀︎︎' : '☾';
})
//fim toggle dark

botaoCadastro.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("clique");

    const cadastroUsuario = {
        CEP: document.getElementById("cep").value,
        LOGRA: document.getElementById("logradouro").value,
        BAIRRO: document.getElementById("bairro").value,
        ESTADO: document.getElementById("estado").value,
        CIDADE: document.getElementById("cidade").value,
        NUMEROCASA: document.getElementById("numeroCasa").value
    };

    localStorage.setItem("cadastroUsuario", JSON.stringify(cadastroUsuario));
    console.log(localStorage.getItem("cadastroUsuario"));

    const dadosSalvos = JSON.parse(localStorage.getItem("cadastroUsuario"));
    document.getElementById("cep").value = dadosSalvos.CEP;
});

document.addEventListener("DOMContentLoaded", () => {

    const temaAtual = localStorage.getItem("Tema");

    if (temaAtual) {
        document.body.classList.add(temaAtual);
        botaoToggleDark.textContent = temaAtual === "dark" ? '☀︎' : '☾';
    }

    const dadosSalvos = JSON.parse(localStorage.getItem("cadastroUsuario"));

    if (dadosSalvos) {
        document.getElementById("cep").value = dadosSalvos.CEP;
        document.getElementById("logradouro").value = dadosSalvos.LOGRA;
        document.getElementById("bairro").value = dadosSalvos.BAIRRO;
        document.getElementById("cidade").value = dadosSalvos.CIDADE;
        document.getElementById("estado").value = dadosSalvos.ESTADO;
        document.getElementById("numeroCasa").value = dadosSalvos.NUMEROCASA;
    }

});