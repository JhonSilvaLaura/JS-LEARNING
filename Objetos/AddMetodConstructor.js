function Persona(nombre, apellido, email) {
  this.nombre = nombre;
  this.apellido = apellido;
  this.email = email;
  this.nombreCompleto = function() {
    return this.nombre + " " + this.apellido;
  }
}


let padre = new Persona("Juan", "Perez", "jperez@mail.com");
console.log(padre.nombreCompleto());


// formas de declarar un obejto 

let miObjeto = new Object();

let miObjeto2 = {};


let miCadena1 = new String("Hola");
let miCadena2 = "Hola";


let miNumero = new Number(1);
let miNumero2 = 1;

let miBoolean = new Boolean(false);
let miBoolean2 = false;

let miArreglo = new Array();
let miArreglo2 = [];

let miFuncion = new Function();
let miFuncion2 = function() { }
