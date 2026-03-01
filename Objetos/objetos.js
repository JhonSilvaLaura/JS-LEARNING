let x = 10;
console.log(x.length);


// creamos una funcion en el objeto 
let persona = {
  nombre: "Juan",
  apellido: "Perez",
  email: "jperez@mail.com",
  edad: 28,
  nombreCompleto: function() {
    return this.nombre + " " + this.apellido;
  }
}

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.apellido);

// imprimir la funcion 
console.log(persona.nombreCompleto());

// imprimir todo el objeto

console.log(persona);


// Creacion de objetos

let persona2 = new Object();
persona2.nombre = "carlos";
persona2.direccion = "Saturno 15";
persona2.tel = "2342245453";


console.log(persona2.tel);

for (nombrePropiedad in persona) {
  console.log(nombrePropiedad);
  console.log(persona[nombrePropiedad]);
}


