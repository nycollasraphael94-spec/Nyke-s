
const comentario = document.getElementById("comentario");
const contador = document.getElementById("contador");
const enviar = document.getElementById("enviar");

comentario.addEventListener("input", function() {

    const restantes = 140 - comentario.value.length;

    contador.textContent = "Caracteres restantes: " + restantes;

    if (restantes === 0) {
        contador.classList.add("limite");
        enviar.disabled = true;
    } else {
        contador.classList.remove("limite");
        enviar.disabled = false;
    }

});
