function bienvenida() {
    alert("Bienvenido a mi Portafolio Web");
}

function validarFormulario() {
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje").value;

    if (nombre === "" || correo === "" || mensaje === "") {
        alert("Por favor completa todos los campos");
        return false;
    }

    alert("Mensaje enviado correctamente");
    return true;
}
