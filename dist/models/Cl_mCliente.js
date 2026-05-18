export default class Cl_mCliente {
    _nombre = "";
    _tipoServicio = 0; // 1. Largo Urbano, 2. Corto Urbano
    _edad = 0;
    _sexo = 0; // 1. Masculino, 2. Femenino
    constructor({ nombre, tipoServicio, edad, sexo }) {
        this.nombre = nombre;
        this.tipoServicio = tipoServicio;
        this.edad = edad;
        this.sexo = sexo;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get tipoServicio() {
        return this._tipoServicio;
    }
    set tipoServicio(tipoServ) {
        this._tipoServicio = +tipoServ;
    }
    get edad() {
        return this._edad;
    }
    set edad(edad) {
        this._edad = +edad;
    }
    get sexo() {
        return this._sexo;
    }
    set sexo(sexo) {
        this._sexo = +sexo;
    }
}
//# sourceMappingURL=Cl_mCliente.js.map