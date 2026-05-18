import Cl_mCliente from "./Cl_mCliente.js";

export default class Cl_mEmpresa {
  public clientes: Cl_mCliente[] = [];

  agregarCliente(cliente: Cl_mCliente) {
    this.clientes.push(cliente);
  }

  cantidadClientes(): number {
    return this.clientes.length;
  }

  ultimaEdad(): number {
    if (this.clientes.length === 0) 
      return 0;
    const ultimoPos = this.clientes.length - 1;
    return this.clientes[ultimoPos].edad;
  }

  // Busca los nombres con edad superior a la del último registro
  // Recorriendo de atrás hacia adelante (orden inverso) para el reporte
  nombresEdadSuperiorAlUltimo(): string[] {
    if (this.clientes.length === 0) 
      return [];

    // 1. Creamos una copia de la lista de clientes para no alterar el orden de la tabla visual
    let clientesOrdenados = [...this.clientes];

    // 2. Los ordenamos por edad de MAYOR a MENOR
    clientesOrdenados.sort((a, b) => b.edad - a.edad);

    // 3. Devolvemos únicamente los nombres ya ordenados por su nivel de edad
    return clientesOrdenados.map(cli => cli.nombre);
  }
}