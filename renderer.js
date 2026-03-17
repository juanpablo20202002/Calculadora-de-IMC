const formulario = document.getElementById("calcularIMC");
const tabla = document.getElementById("tablaregistros");
const botonDescargar = document.getElementById("descargarHistorial");

let historial = [];

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const peso = parseFloat(document.getElementById("Peso").value);
    const altura = parseFloat(document.getElementById("Altura").value);

    const imc = peso / (altura * altura);

    const resultado = document.querySelector("output div");

    resultado.textContent = "Resultado: " + imc.toFixed(2);

    const registro = {
        peso: peso,
        altura: altura,
        imc: imc.toFixed(2)
    };

    historial.push(registro);

    agregarFilaTabla(registro);

});

function agregarFilaTabla(registro){

    const fila = document.createElement("tr");

    const celdaPeso = document.createElement("td");
    celdaPeso.textContent = registro.peso;

    const celdaAltura = document.createElement("td");
    celdaAltura.textContent = registro.altura;

    const celdaIMC = document.createElement("td");
    celdaIMC.textContent = registro.imc;

    fila.appendChild(celdaPeso);
    fila.appendChild(celdaAltura);
    fila.appendChild(celdaIMC);

    tabla.appendChild(fila);

}

botonDescargar.addEventListener("click", function(){

    let contenido = "HISTORIAL DE IMC\n";

    historial.forEach(function(registro){

        contenido += "Peso: " + registro.peso;
        contenido += "Altura: " + registro.altura;
        contenido += "IMC: " + registro.imc + "\n";

    });

    const archivo = new Blob([contenido], {type: "text/plain"});

    const enlace = document.createElement("a");

    enlace.href = URL.createObjectURL(archivo);

    enlace.download = "historial imc.txt";

    enlace.click();

});