// Boton del hero
function mostrarMensaje() {
    alert("¡Tenemos 20% de descuento este fin de semana!");
}

// Captura de formulario en Doom
function guardarReserva(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let fecha = document.getElementById("fecha").value;

    alert("Reserva ingresada para el día: " + fecha);

    console.log("Nombre:", nombre);
    console.log("Correo:", correo);
    console.log("Fecha:", fecha);

    // Cambiar color del botón después de reservar
    document.querySelector("button[type='submit']").style.backgroundColor = "green";
}