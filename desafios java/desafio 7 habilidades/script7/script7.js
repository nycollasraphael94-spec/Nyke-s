
const habilidade = document.getElementById("habilidade");
const adicionar = document.getElementById("adicionar");
const lista = document.getElementById("listaHabilidades");


function adicionarHabilidade() {

    const texto = habilidade.value.trim();

 
    if (texto === "") {
        return;
    }


    const badge = document.createElement("div");
    badge.classList.add("badge");

  
    const nome = document.createElement("span");
    nome.textContent = texto;

    
    const remover = document.createElement("button");
    remover.textContent = "X";
    remover.classList.add("remover");

    remover.addEventListener("click", function() {
        badge.remove();
    });

    
    badge.appendChild(nome);
    badge.appendChild(remover);

    lista.appendChild(badge);


    habilidade.value = "";

    
    habilidade.focus();
}

adicionar.addEventListener("click", adicionarHabilidade);

habilidade.addEventListener("keyup", function(event) {

    if (event.key === "Enter") {
        adicionarHabilidade();
    }

});
