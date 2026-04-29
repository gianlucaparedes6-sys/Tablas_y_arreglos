// Función paso 2
function generarNumero() {
    let numero = Math.floor(Math.random() * 100) + 1;
    return numero;
}

// Función paso 3
function generarAleatorios() {

    let aleatorios = [];

    let cantidad = parseInt(document.getElementById("txtCantidad").value);

    if (isNaN(cantidad) || cantidad < 5 || cantidad > 20) {
        alert("Ingrese un numero entre 5 y 20");
        return;
    }

    for (let i = 0; i < cantidad; i++) {

        console.log(i); // imprime índice

        let numeroGenerado = generarNumero();

        aleatorios.push(numeroGenerado);
    }

    mostrarResultados(aleatorios);
}

// Función paso 4
function mostrarResultados(arregloNumeros) {

    let contenido = "<table border='1'>";

    for (let i = 0; i < arregloNumeros.length; i++) {
        contenido += "<tr>";
        contenido += "<td>" + arregloNumeros[i] + "</td>";
        contenido += "</tr>";
    }

    contenido += "</table>";

    document.getElementById("resultados").innerHTML = contenido;
}