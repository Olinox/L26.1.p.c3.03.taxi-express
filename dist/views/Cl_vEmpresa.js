export default class Cl_vEmpresa {
    btNuevo;
    tabla;
    divSalida;
    constructor() {
        this.btNuevo = document.getElementById("empresa_btNuevoCliente");
        this.tabla = document.getElementById("empresa_tablaClientes");
        this.divSalida = document.getElementById("salida");
    }
    onNuevoCliente(cb) {
        this.btNuevo.onclick = cb;
    }
    mostrarResultados(datos) {
        // 1. Limpiamos la tabla
        this.tabla.innerHTML = "";
        // 2. Llenamos la tabla fila por fila con el sexo en letras
        datos.detallesClientes.forEach((cli) => {
            let fila = this.tabla.insertRow();
            let sexoLetra = "";
            if (cli.sexo === 1) {
                sexoLetra = "M";
            }
            else if (cli.sexo === 2) {
                sexoLetra = "F";
            }
            else {
                sexoLetra = cli.sexo;
            }
            fila.innerHTML = `
        <td>${cli.nombre}</td>
        <td>${cli.tipoServicio}</td>
        <td>${cli.edad}</td>
        <td>${sexoLetra}</td>
      `;
        });
        // 3. Tomamos directamente los 2 nombres que tienen la edad superior en todo la tabla
        let nombresFiltrados = datos.nombresSuperiores.slice(0, 2);
        // 4. Imprimimos el reporte final en pantalla
        this.divSalida.innerHTML = `
        <p>Cantidad de clientes procesados: ${datos.cantidad}</p>
        <p>La ultima edad es: ${datos.ultEdad}</p>
        <p>Nombres con edad superior al ultimo: ${nombresFiltrados.join(", ")}</p>
        <p>Métodos usados: forEach, push, length, sort, slice</p>
    `;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map