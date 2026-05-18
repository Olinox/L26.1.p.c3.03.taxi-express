export default class Cl_mEmpresa {
    clientes = [];
    agregarCliente(cliente) {
        this.clientes.push(cliente);
    }
    cantidadClientes() {
        return this.clientes.length;
    }
    ultimaEdad() {
        if (this.clientes.length === 0)
            return 0;
        const ultimoPos = this.clientes.length - 1;
        return this.clientes[ultimoPos].edad;
    }
    // Busca los nombres con edad superior a la del último registro
    // Recorriendo de atrás hacia adelante (orden inverso) para el reporte
    nombresEdadSuperiorAlUltimo() {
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
//# sourceMappingURL=Cl_mEmpresa.js.map