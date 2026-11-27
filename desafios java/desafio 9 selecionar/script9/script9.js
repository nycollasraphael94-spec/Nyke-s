

const selecionarTodos = document.getElementById("selecionarTodos");

const itens = document.querySelectorAll(".item");

selecionarTodos.addEventListener("change", function() {

    itens.forEach(function(item) {

        item.checked = selecionarTodos.checked;

    });

});


itens.forEach(function(item) {

    item.addEventListener("change", function() {

        const todosMarcados = [...itens].every(function(item) {
            return item.checked;
        });

        selecionarTodos.checked = todosMarcados;

    });

});
