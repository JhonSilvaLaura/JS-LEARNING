let persona1 = {
  nombre: "Juan",
  apellido: "Perez",
  nombreCompleto: function(titulo, tel) {
    return titulo + ": " + this.nombre + " " + this.apellido; + " , " + tel;
  }
}

let persona2 = {
  nombre: "Carlos",
  apellido: "lara"
}

console.log(persona1.nombreCompleto("lic.", "234244234324"));



let arreglo = ["ing", "2532423422"];
console.log(persona1.nombreCompleto.apply(persona2, arreglo));
