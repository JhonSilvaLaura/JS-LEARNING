class Empleado {
  constructor(nombre, sueldo) {
    this._nombre = nombre;
    this._sueldo = sueldo;
  }

  obtenerDetalles() {
    return `Empleado:\n \tnombre: ${this._nombre},\n \tsueldo: ${this._sueldo}`;
  }
}

class Gerente extends Empleado {
  constructor(nombre, sueldo, departamento) {
    super(nombre, sueldo);
    this._departamento = departamento;
  }

  obtenerDetalles() {
    return `Gerente:\n \t${super.obtenerDetalles()},\n \tdepto: ${this._departamento}\n`;
  }

}

function imprimir(tipo) {
  console.log(tipo.obtenerDetalles());
  // determinar el tipo
  if (tipo instanceof Empleado) {
    console.log("Es un objeto de tipo empleado");
  }
  else if (tipo instanceof Gerente) {
    console.log("Es un objeto de tipo gerente");
  }
  else if (tipo instanceof Object) {
    console.log("Es un tipo object")
  }
}


let empleado1 = new Empleado("Juan", 300);

let gerente1 = new Gerente("Carlos", 5000, "Sistemas");

imprimir(empleado1);
imprimir(gerente1);

