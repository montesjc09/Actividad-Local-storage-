const CLAVE = "clientes";

export function obtenerClientes() {

    let datos = localStorage.getItem(CLAVE);

    // Si el almacenamiento no existe lo crea
    if (datos == null) {

        localStorage.setItem(CLAVE, JSON.stringify([]));

        return [];

    }

    return JSON.parse(datos);

}

export function guardarCliente(cliente) {

    let clientes = obtenerClientes();

    // Busca si ya existe
    let existe = clientes.find(c =>

        c.nombre.toLowerCase() == cliente.nombre.toLowerCase()

        &&

        c.apellido.toLowerCase() == cliente.apellido.toLowerCase()

    );

    // Evita registros duplicados
    if (existe) {

        return false;

    }

    clientes.push(cliente);

    localStorage.setItem(CLAVE, JSON.stringify(clientes));

    return true;

}