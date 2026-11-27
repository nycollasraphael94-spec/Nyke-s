
const departamento = document.getElementById("departamento");
const funcionario = document.getElementById("funcionario");


const funcionarios = {
    TI: ["Allan", "Beatriz", "Carlos"],
    RH: ["Daniela", "Eduardo"]
};


departamento.addEventListener("change", function() {

  
    funcionario.innerHTML = "";

  
    const opcaoInicial = document.createElement("option");
    opcaoInicial.value = "";
    opcaoInicial.textContent = "Selecione um funcionário";

    funcionario.appendChild(opcaoInicial);

    const selecionado = departamento.value;

    if (funcionarios[selecionado]) {

        
        funcionarios[selecionado].forEach(function(nome) {

            const opcao = document.createElement("option");

            opcao.value = nome;
            opcao.textContent = nome;

            funcionario.appendChild(opcao);

        });

    }

});
