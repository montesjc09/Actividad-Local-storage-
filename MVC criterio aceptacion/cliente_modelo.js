export default class Cliente {

    constructor(nombre, apellido, rol) {

        this.nombre = nombre;
        this.apellido = apellido;
        this.rol = rol;

    }

    // Regla de negocio del modelo
    nombreValido() {

        return this.nombre.length > 3;

    }

}