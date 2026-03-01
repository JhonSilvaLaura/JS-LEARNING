/*
=========================================================
 CLASES EN JAVASCRIPT
=========================================================

Las clases en JavaScript permiten crear objetos usando
Programación Orientada a Objetos (POO).

Una clase funciona como un molde que define:
- Propiedades (datos)
- Métodos (comportamientos)

Internamente JavaScript usa prototipos, pero las clases
hacen el código más claro y ordenado.

=========================================================
*/

// ------------------------------------------------------
// 1️⃣ CREAR CLASE Y CONSTRUCTOR
// ------------------------------------------------------
// El constructor se ejecuta automáticamente cuando se
// crea un objeto usando la palabra clave `new`.

class Persona {

  constructor(nombre, apellido) {
    this.nombre = nombre;
    this.apellido = apellido;
  }

}

// Creación de objetos (instancias)
let persona1 = new Persona("Juan", "Perez");
console.log(persona1);

let persona2 = new Persona("Carlos", "Lara");
console.log(persona2);

// ------------------------------------------------------
// 2️⃣ MÉTODOS GET Y SET
// ------------------------------------------------------
// Get → obtener el valor de una propiedad
// Set → modificar el valor de una propiedad
//
// Se usan para controlar el acceso a los datos del objeto.

class Humano {

  constructor(nombre1, apellido1) {
    this.nombre1 = nombre1;
    this.apellido1 = apellido1;
  }

  // Getter (obtener valor)
  get nombre() {
    return this.nombre1;
  }

  // Setter (modificar valor)
  set nombre(nuevoNombre) {
    this.nombre1 = nuevoNombre;
  }

}

let person1 = new Humano("Juana", "Pereza");

// Usando el setter
person1.nombre = "Juan Carlos";

// Usando el getter
console.log(person1.nombre);

// ------------------------------------------------------
// 3️⃣ HOISTING Y CLASES
// ------------------------------------------------------
// Las clases NO tienen hoisting.
//
// Esto significa que una clase NO puede usarse antes
// de ser declarada.
//
//  Error:
// let p = new Persona();
//
// ✔ Correcto:
// declarar la clase primero y luego usarla.

// ------------------------------------------------------
// 4️⃣ HERENCIA EN JAVASCRIPT
// ------------------------------------------------------
// La herencia permite que una clase hija herede
// propiedades y métodos de una clase padre.
//
// Se usa la palabra clave `extends`.

class Empleado extends Persona {

  constructor(nombre, apellido, sueldo) {
    super(nombre, apellido); // llama al constructor padre
    this.sueldo = sueldo;
  }

  mostrarDatos() {
    return `${this.nombre} ${this.apellido} - Sueldo: ${this.sueldo}`;
  }

}

let empleado1 = new Empleado("Luis", "Ramirez", 2500);
console.log(empleado1.mostrarDatos());

// ------------------------------------------------------
// 5️⃣ HEREDAR MÉTODOS
// ------------------------------------------------------
// La clase hija puede usar métodos de la clase padre
// sin volver a escribirlos.

class Cliente extends Persona {
  constructor(nombre, apellido, categoria) {
    super(nombre, apellido);
    this.categoria = categoria;
  }
}

let cliente1 = new Cliente("Ana", "Torres", "Premium");
console.log(cliente1);

// ------------------------------------------------------
// 6️⃣ SOBRESCRITURA DE MÉTODOS
// ------------------------------------------------------
// La sobrescritura ocurre cuando una clase hija redefine
// un método que ya existe en la clase padre.

class PersonaVIP extends Persona {

  constructor(nombre, apellido) {
    super(nombre, apellido);
  }

  // Sobrescritura
  nombreCompleto() {
    return `VIP: ${this.nombre} ${this.apellido}`;
  }

}

let vip1 = new PersonaVIP("Mario", "Lopez");
console.log(vip1.nombreCompleto());

// ------------------------------------------------------
// 7️⃣ CLASE OBJECT, toString Y POLIMORFISMO
// ------------------------------------------------------
// Todas las clases heredan de Object.
// toString() se puede sobrescribir para personalizar
// la salida del objeto.

class Producto {

  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

  toString() {
    return `Producto: ${this.nombre} - Precio: ${this.precio}`;
  }

}

let prod1 = new Producto("Laptop", 3500);
console.log(prod1.toString());

// ------------------------------------------------------
//  RESUMEN RÁPIDO
// ------------------------------------------------------
//
// ✔ class → define la clase
// ✔ constructor → inicializa datos
// ✔ this → referencia al objeto
// ✔ get / set → control de acceso
// ✔ extends → herencia
// ✔ super() → constructor padre
// ✔ sobrescritura → redefinir métodos
// ✔ toString() → personalizar salida
//
//  Las clases se usan en proyectos reales como:
// usuarios, productos, cuentas bancarias, APIs, etc.
//
// ======================================================

