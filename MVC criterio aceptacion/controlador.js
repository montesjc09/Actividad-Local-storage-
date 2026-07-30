import Cliente from "./cliente_modelo.js";
import { guardarCliente } from "./api_modelo.js";

const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

// Escucha el envío del formulario
formulario.addEventListener("submit", function (e) {

    // Evita que la página se recargue
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let rol = document.getElementById("rol").value;

    // Construye el objeto del modelo
    let cliente = new Cliente(nombre, apellido, rol);

    // El modelo valida el nombre
    if (!cliente.nombreValido()) {

        mensaje.innerHTML = "El nombre debe tener más de 3 caracteres.";

        return;

    }

    // Solicita guardar al modelo de datos
    let guardado = guardarCliente(cliente);

    if (guardado) {

        // Actualiza la vista
        mensaje.innerHTML = "Hola " + nombre + ", registro exitoso.";

        formulario.reset();

    } else {

        mensaje.innerHTML = "El cliente ya existe.";

    }

});