document.getElementById("incrementar").addEventListener("click", function(){
    const traerNumero = document.getElementById("contador");

    const obtenerNumero = traerNumero.innerHTML;

    const nuevoNumero = parseInt(obtenerNumero) + 1;

    if(nuevoNumero >= 10){
        traerNumero.style.color = "red";
    }

    traerNumero.innerHTML = nuevoNumero;
});

document.getElementById("decrementar").addEventListener("click", function(){
    const traerNumero = document.getElementById("contador");

    const obtenerNumero = traerNumero.innerHTML;

    const nuevoNumero = parseInt(obtenerNumero) - 1;

    if(nuevoNumero <= 10){
        traerNumero.style.color = "black";
    }

    traerNumero.innerHTML = nuevoNumero;
});