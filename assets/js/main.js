function obtenernumero() {
    let numero1 = parseFloat(document.getElementById('numero1').value);
    let numero2 = parseFloat(document.getElementById('numero2').value);

    if (isNaN(numero1) || isNaN(numero2)) {
    alert("Por favor ingrese números válidos.");
    return null;
    }

    return { numero1, numero2 };
}

function sumar() {
    let datos = obtenernumero();
    if (datos == null) {
    return;
    }

    let resultado = datos.numero1 + datos.numero2;
    alert("La suma es: " + resultado);
    document.getElementById("resultado").textContent = resultado;
}

function restar() {
    let datos = obtenernumero();
    if (datos == null) {  }

    let resultado = datos.numero1 - datos.numero2;
    alert("La resta es: " + resultado);
    document.getElementById("resultado").textContent = resultado;
}

// Aquí conectamos los botones con las funciones
document.getElementById("sumar").addEventListener("click", sumar);
document.getElementById("restar").addEventListener("click", restar);