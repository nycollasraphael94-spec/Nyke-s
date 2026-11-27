
const telefone = document.getElementById("telefone");

telefone.addEventListener("keyup", function() {

    
    let valor = telefone.value.replace(/\D/g, "");

 
    valor = valor.substring(0, 11);

   
    if (valor.length > 0) {
        valor = "(" + valor;
    }

    if (valor.length > 3) {
        valor = valor.substring(0, 3) + ") " +
                valor.substring(3);
    }

    
    if (valor.length > 10) {
        valor = valor.substring(0, 10) + "-" +
                valor.substring(10);
    }

    telefone.value = valor;

});
