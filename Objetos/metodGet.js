// constructor 


function Persona(nombre, apellido, email) {
  this.nombre = nombre;
  this.apellido = apellido;
  this.email = email;
}

let padre = new Persona("Juan", "Abo", "jAlb@mail.com");
console.log(padre);


let madre = new Persona("Laura", "Quintero", "lquintero@mail.com");

console.log(madre);




















// metod get and set 


let persona = {
  nombre: "Juan",
  apellido: "Perez",
  email: "jperez@mail.com",
  edad: 29,
  idioma: "us",
  get lang() {
    return this.idioma.toUpperCase();
  },
  set lang(lang) {
    this.idioma = lang.toUpperCase();
  },
  get nombreCompleto() {
    return this.nombre + " " + this.apellido;
  }
}


console.log(persona.nombreCompleto);
console.log(persona.lang);

persona.lang = "en";

console.log(persona.idioma);




