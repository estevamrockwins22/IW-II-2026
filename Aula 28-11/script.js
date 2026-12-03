
const formulario = document.getElementById("formBanda");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Criando o objeto
    const integrante = {};

    // Capturando os campos do formulário
    const dados = new FormData(formulario);

    // Percorrendo os dados e adicionando ao objeto
    dados.forEach((valor, chave) => {

        if (chave === "estilos") {

            if (!integrante[chave]) {
                integrante[chave] = [];
            }

            integrante[chave].push(valor);

        } else {
            integrante[chave] = valor;
        }

    });

    // Mostrando o objeto no console
    console.log(integrante);

    // Mostrando o objeto na tela
    const resultado = document.getElementById("saida");

    resultado.textContent = JSON.stringify(integrante, null, 4);

    alert("Integrante cadastrado com sucesso!");

});
