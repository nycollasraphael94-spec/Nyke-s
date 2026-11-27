
const dataNascimento = document.getElementById("dataNascimento");
const aviso = document.getElementById("aviso");
const finalizar = document.getElementById("finalizar");

dataNascimento.addEventListener("change", function() {

    const nascimento = new Date(dataNascimento.value + "T00:00:00");
    const hoje = new Date();

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const mes = hoje.getMonth() - nascimento.getMonth();

  
    if (
        mes < 0 ||
        (mes === 0 && hoje.getDate() < nascimento.getDate())
    ) {
        idade--;
    }

    if (idade < 18) {

        aviso.textContent = "Apenas para maiores de idade";
        finalizar.disabled = true;

    } else {

        aviso.textContent = "";
        finalizar.disabled = false;

    }

});


document.getElementById("formCadastro").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Cadastro finalizado com sucesso!");
});
