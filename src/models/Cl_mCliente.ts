export default class Cl_mCliente {
  private _nombre: string = "";
  private _tipoServicio: number = 0; // 1. Largo Urbano, 2. Corto Urbano
  private _edad: number = 0;
  private _sexo: number = 0; // 1. Masculino, 2. Femenino

  constructor({ nombre, tipoServicio, edad, sexo }: { nombre: string; tipoServicio: number; edad: number; sexo: number }) {
    this.nombre = nombre;
    this.tipoServicio = tipoServicio;
    this.edad = edad;
    this.sexo = sexo;
  }

  get nombre(): string { 
    return this._nombre; 
  }
  set nombre(nombre: string) { 
    this._nombre = nombre; 
  }

  get tipoServicio(): number { 
    return this._tipoServicio; 
  }
  set tipoServicio(tipoServ: number) { 
    this._tipoServicio = +tipoServ; 
  }

  get edad(): number { 
    return this._edad; 
  }
  set edad(edad: number) { 
    this._edad = +edad; 
  }

  get sexo(): number { 
    return this._sexo; 
  }
  set sexo(sexo: number) { 
    this._sexo = +sexo; 
  }
}