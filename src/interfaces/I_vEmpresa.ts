export interface I_vEmpresa {
  onNuevoCliente(callback: () => void): void;
  mostrarResultados(datos: {
    detallesClientes: { nombre: string; tipoServicio: number; edad: number; sexo: number }[];
    cantidad: number;
    ultEdad: number;
    nombresSuperiores: string[];
  }): void;
}