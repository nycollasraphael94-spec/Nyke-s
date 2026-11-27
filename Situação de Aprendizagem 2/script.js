
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const mensagem = document.getElementById("mensagemLogin");

        if (email === "" || senha === "") {
            mensagem.textContent = "Preencha todos os campos.";
            return;
        }

        localStorage.setItem("usuarioEmail", email);
        localStorage.setItem("usuarioNome", email.split("@")[0]);

        window.location.href = "perfil.html";
    });
}

const nomePerfil = document.getElementById("nomePerfil");

if (nomePerfil) {
    const emailSalvo = localStorage.getItem("usuarioEmail") || "usuario@email.com";
    const nomeSalvo = localStorage.getItem("usuarioNome") || "Usuário";
    const nomeFormatado = nomeSalvo.replace(/[._-]/g, " ");

    nomePerfil.textContent = nomeFormatado;
    document.getElementById("nomeDado").textContent = nomeFormatado;
    document.getElementById("emailPerfil").textContent = emailSalvo;
    document.getElementById("avatar").textContent = nomeFormatado.charAt(0).toUpperCase();
}

const botaoSair = document.getElementById("sair");

if (botaoSair) {
    botaoSair.addEventListener("click", function() {
        localStorage.removeItem("usuarioEmail");
        localStorage.removeItem("usuarioNome");
        window.location.href = "index.html";
    });
}

const pesquisa = document.getElementById("pesquisa");

if (pesquisa) {
    pesquisa.addEventListener("input", function() {
        const filtro = pesquisa.value.toLowerCase();
        const linhas = document.querySelectorAll("#listaUsuarios tr");
        let encontrados = 0;

        linhas.forEach(function(linha) {
            const texto = linha.textContent.toLowerCase();

            if (texto.includes(filtro)) {
                linha.style.display = "";
                encontrados++;
            } else {
                linha.style.display = "none";
            }
        });

        document.getElementById("contador").textContent =
            encontrados + (encontrados === 1 ? " usuário" : " usuários");

        document.getElementById("semResultado").style.display =
            encontrados === 0 ? "block" : "none";
    });
}
