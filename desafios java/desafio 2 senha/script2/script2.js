
const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmarSenha");
const mensagem = document.getElementById("mensagem");
const cadastrar = document.getElementById("cadastrar");

confirmarSenha.addEventListener("input", function() {

    if (senha.value === confirmarSenha.value &&
        senha.value !== "") {

        mensagem.textContent = "As senhas coincidem";
        mensagem.classList.add("correto");
        mensagem.classList.remove("incorreto");

        cadastrar.disabled = false;

    } else {

        mensagem.textContent = "As senhas são diferentes";
        mensagem.classList.add("incorreto");
        mensagem.classList.remove("correto");

        cadastrar.disabled = true;
    }

});

senha.addEventListener("input", function() {
    confirmarSenha.dispatchEvent(new Event("input"));
});

