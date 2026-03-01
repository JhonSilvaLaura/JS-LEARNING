/*
=========================================================
PALABRA STATIC EN JAVASCRIPT
=========================================================

La palabra `static` se usa para crear métodos y atributos
que pertenecen a la CLASE y NO a los objetos (instancias).

Se accede usando el nombre de la clase
NO se puede acceder desde un objeto creado con `new`

=========================================================
*/

// ------------------------------------------------------
// 97️⃣ PALABRA STATIC EN JAVASCRIPT
// ------------------------------------------------------
// Un método static pertenece a la clase y no al objeto.

class Calculadora {

  static sumar(a, b) {
    return a + b;
  }

}

// ✔ Correcto
console.log(Calculadora.sumar(5, 3));

//  Error (no funciona)
// let calc = new Calculadora();
// calc.sumar(5, 3);

// ------------------------------------------------------
// 98️⃣ ATRIBUTOS ESTÁTICOS EN JAVASCRIPT
// ------------------------------------------------------
// Un atributo static es compartido por toda la clase.

class Usuario {

  static contador = 0;

  constructor(nombre) {
    this.nombre = nombre;
    Usuario.contador++;
  }

}

let u1 = new Usuario("Juan");
let u2 = new Usuario("Carlos");

console.log(Usuario.contador); // 2

// ------------------------------------------------------
// 99️⃣ ATRIBUTOS ESTÁTICOS VS NO ESTÁTICOS
// ------------------------------------------------------

class Producto {

  // Atributo estático (de la clase)
  static categoria = "Tecnología";

  // Atributo NO estático (del objeto)
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

}

let p1 = new Producto("Laptop", 3000);
let p2 = new Producto("Mouse", 50);

// Atributo no estático → desde el objeto
console.log(p1.nombre);
console.log(p2.precio);

// Atributo estático → desde la clase
console.log(Producto.categoria);

// ------------------------------------------------------
// 100️⃣ EJEMPLO REAL DE USO DE STATIC
// ------------------------------------------------------
// static se usa cuando la lógica NO depende de un objeto.

class Validaciones {

  static esNumero(valor) {
    return !isNaN(valor);
  }

  static esEmail(email) {
    return email.includes("@");
  }

}

console.log(Validaciones.esNumero(10));       // true
console.log(Validaciones.esNumero("abc"));    // false
console.log(Validaciones.esEmail("a@b.com")); // true

// ------------------------------------------------------
// 101️⃣ CREACIÓN DE CONSTANTES ESTÁTICAS
// ------------------------------------------------------
// static se usa para valores constantes compartidos.

class Config {

  static IVA = 0.18;
  static MONEDA = "PEN";

}

let precio = 100;
let total = precio + (precio * Config.IVA);

console.log(`Total: ${total} ${Config.MONEDA}`);

// ------------------------------------------------------
//  EJEMPLO COMPLETO (STATIC + CLASE NORMAL)
// ------------------------------------------------------

class CuentaBancaria {

  static banco = "Banco Central";

  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  mostrarDatos() {
    return `${this.titular} - Saldo: ${this.saldo}`;
  }

  static infoBanco() {
    return `Banco: ${CuentaBancaria.banco}`;
  }

}

let cuenta1 = new CuentaBancaria("Juan", 500);
console.log(cuenta1.mostrarDatos());

// Método static
console.log(CuentaBancaria.infoBanco());

// ------------------------------------------------------
//  RESUMEN RÁPIDO
// ------------------------------------------------------
//
// ✔ static pertenece a la CLASE
// ✔ NO necesita crear objetos
// ✔ Se usa con: NombreClase.metodo()
// ✔ Ideal para:
//    - utilidades
//    - validaciones
//    - constantes
//    - contadores globales
//
//  No se accede desde instancias
// ======================================================
