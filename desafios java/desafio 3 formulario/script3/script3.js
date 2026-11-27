
const produto = document.getElementById("produto");
const quantidade = document.getElementById("quantidade");
const total = document.getElementById("total");

function calcularTotal() {

    const preco = Number(produto.value);
    const qtd = Number(quantidade.value);

    const valorTotal = preco * qtd;

    total.textContent = "Total: " +
        valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}


produto.addEventListener("change", calcularTotal);


quantidade.addEventListener("input", calcularTotal);

calcularTotal();
