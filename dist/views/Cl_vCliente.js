export default class Cl_vCliente {
    vista;
    inNombre;
    inTipoServicio;
    inEdad;
    inSexo;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById("cliente");
        this.inNombre = document.getElementById("cliente_inNombre");
        this.inTipoServicio = document.getElementById("cliente_inTipoServicio");
        this.inEdad = document.getElementById("cliente_inEdad");
        this.inSexo = document.getElementById("cliente_inSexo");
        this.btAceptar = document.getElementById("cliente_btAceptar");
        this.btCancelar = document.getElementById("cliente_btCancelar");
    }
    get nombre() { return this.inNombre.value; }
    get tipoServicio() { return parseInt(this.inTipoServicio.value); }
    get edad() { return parseInt(this.inEdad.value); }
    get sexo() { return parseInt(this.inSexo.value); }
    mostrar() { this.vista.style.display = "block"; }
    ocultar() { this.vista.style.display = "none"; }
    onAceptar(cb) { this.btAceptar.onclick = cb; }
    onCancelar(cb) { this.btCancelar.onclick = cb; }
}
//# sourceMappingURL=Cl_vCliente.js.map