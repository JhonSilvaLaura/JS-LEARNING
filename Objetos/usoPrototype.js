function Persona(nombre, apellido, email) {
  this.nombre = nombre;
  this.apellido = apellido;
  this.email = email;
  this.nombreCompleto = function() {
    return this.nombre + " " + this.apellido;
  }
}

Persona.prototype.tel = "435345354353534534534";


let madre = new Persona("Laura", "Lonida", "llonida@mail.com");
madre.tel = "23423";
console.log(madre);


