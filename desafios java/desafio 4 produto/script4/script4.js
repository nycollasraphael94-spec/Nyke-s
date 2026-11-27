
const form = document.getElementById("formProduto");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function(event) {

  
    event.preventDefault();

  
    const nome = document.getElementById("nome").value;
    const categoria = document.getElementById("categoria").value;
    const preco = Number(document.getElementById("preco").value);


    const produto = {
        nome: nome,
        categoria: categoria,
        preco: preco
    };

   
    const json = JSON.stringify(produto, null, 4);

    resultado.textContent = json;

    console.log(produto);

});
