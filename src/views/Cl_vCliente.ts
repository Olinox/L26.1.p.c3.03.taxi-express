import { I_vCliente } from "../interfaces/I_vCliente.js";

export default class Cl_vCliente implements I_vCliente {
  private vista: HTMLElement;
  private inNombre: HTMLInputElement;
  private inTipoServicio: HTMLSelectElement;
  private inEdad: HTMLInputElement;
  private inSexo: HTMLSelectElement;
  private btAceptar: HTMLButtonElement;
  private btCancelar: HTMLButtonElement;

  constructor() {
    this.vista = document.getElementById("cliente") as HTMLElement;
    this.inNombre = document.getElementById("cliente_inNombre") as HTMLInputElement;
    this.inTipoServicio = document.getElementById("cliente_inTipoServicio") as HTMLSelectElement;
    this.inEdad = document.getElementById("cliente_inEdad") as HTMLInputElement;
    this.inSexo = document.getElementById("cliente_inSexo") as HTMLSelectElement;
    this.btAceptar = document.getElementById("cliente_btAceptar") as HTMLButtonElement;
    this.btCancelar = document.getElementById("cliente_btCancelar") as HTMLButtonElement;
  }

  get nombre(): string { return this.inNombre.value; }
  get tipoServicio(): number { return parseInt(this.inTipoServicio.value); }
  get edad(): number { return parseInt(this.inEdad.value); }
  get sexo(): number { return parseInt(this.inSexo.value); }

  mostrar() { this.vista.style.display = "block"; }
  ocultar() { this.vista.style.display = "none"; }

  onAceptar(cb: () => void) { this.btAceptar.onclick = cb; }
  onCancelar(cb: () => void) { this.btCancelar.onclick = cb; }
}