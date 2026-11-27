
const tema = document.getElementById("tema");
const status = document.getElementById("status");

const temaSalvo = localStorage.getItem("tema");


if (temaSalvo === "escuro") {

    document.body.classList.add("dark-theme");
    tema.checked = true;
    status.textContent = "Tema escuro ativado";

} else {

    document.body.classList.remove("dark-theme");
    tema.checked = false;
    status.textContent = "Tema claro ativado";

}


tema.addEventListener("change", function() {

    if (tema.checked) {

        document.body.classList.add("dark-theme");

        localStorage.setItem("tema", "escuro");

        status.textContent = "Tema escuro ativado";

    } else {

        document.body.classList.remove("dark-theme");

        localStorage.setItem("tema", "claro");

        status.textContent = "Tema claro ativado";

    }

});
