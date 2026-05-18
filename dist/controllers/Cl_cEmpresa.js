/**
3. TAXI EXPRESS
La empresa TAXI EXPRESS C.A, dedicada al ramo de servicios de transporte, señala que, por
el aumento de su cartera de clientes, necesita un sistema automatizado que le permita llevar
ciertas estadísticas. Para ello por cada cliente que atiende le toma los siguientes datos: nombre,
tipo de servicio a tomar (1. Largo Urbano, 2. Corto Urbano), edad y sexo (1. Masculino o 2.
Femenino). Es significativo para la empresa, obtener un reporte que contenga: a) Cantidad de
clientes femeninas mayores de edad, b) cuál ha sido la menor edad atendida, c) promedio de
edad de los clientes.

Al ser consultada por la forma como desean que se presente la salida, la empresa suministra
el siguiente formato, informando que Juan (20 años) tomó servicio corto, Ana (19) largo, Lin
(18) corto, y Mary (15) largo:
Cantidad de clientes femeninas mayores de edad: 2
La menor edad atendida fue de 15 años
El promedio de edad de los clientes es de 18 años
 */
import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_mCliente from "../models/Cl_mCliente.js";
import Cl_vCliente from "../views/Cl_vCliente.js";
import Cl_cCliente from "./Cl_cCliente.js";
export default class Cl_cEmpresa {
    mEmpresa;
    vEmpresa;
    cCliente;
    constructor(vEmpresa) {
        this.mEmpresa = new Cl_mEmpresa();
        this.vEmpresa = vEmpresa;
        const vCliente = new Cl_vCliente();
        this.cCliente = new Cl_cCliente(vCliente);
        // Carga Hardcoded (En duro) inicial
        const clientesHardcoded = [
            new Cl_mCliente({ nombre: "Juan", tipoServicio: 2, edad: 20, sexo: 1 }),
            new Cl_mCliente({ nombre: "Ana", tipoServicio: 1, edad: 19, sexo: 2 }),
            new Cl_mCliente({ nombre: "Lin", tipoServicio: 2, edad: 18, sexo: 2 }),
            new Cl_mCliente({ nombre: "Mary", tipoServicio: 1, edad: 15, sexo: 2 })
        ];
        clientesHardcoded.forEach(cli => this.mEmpresa.agregarCliente(cli));
        this.vEmpresa.onNuevoCliente(() => this.solicitarCliente());
    }
    reportar() {
        const detallesClientes = this.mEmpresa.clientes.map((cli) => {
            return {
                nombre: cli.nombre,
                tipoServicio: cli.tipoServicio,
                edad: cli.edad,
                sexo: cli.sexo
            };
        });
        this.vEmpresa.mostrarResultados({
            detallesClientes,
            cantidad: this.mEmpresa.cantidadClientes(),
            ultEdad: this.mEmpresa.ultimaEdad(),
            nombresSuperiores: this.mEmpresa.nombresEdadSuperiorAlUltimo()
        });
    }
    solicitarCliente() {
        this.cCliente.solicitarCliente((nuevoCli) => {
            if (nuevoCli !== null) {
                this.mEmpresa.agregarCliente(nuevoCli);
                this.reportar();
            }
        });
    }
}
//# sourceMappingURL=Cl_cEmpresa.js.map