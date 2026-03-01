let persona = {
  nombre: "Juan",
  apellido: "Perez",
  email: "jperez@mail.com",
  edad: 28,
  nombreCompleto: function() {
    return this.nombre + " " + this.apellido;
  }
}


persona.tel = "234324234342";


console.log(persona);

// borrar la propiedad y valor asociado 

delete persona.tel;

console.log(persona);


// otras formas de imprimir nuestros objetos

// concatenar cada valor de cada propiedad

console.log(persona.nombre + " , " + persona.apellido);

// for in 

for (nombrePropiedad in persona) {
  console.log(persona[nombrePropiedad]);
}

// 1,

let personaArray = Object.values(persona);
console.log(personaArray);


// 2.

let personaString = JSON.stringify(persona);
console.log(personaString);
