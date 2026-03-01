/*
 *  USO DE ARREGLOS
 
 Un arreglos nos permite almacenar multiples valores en una 
 sola variable, en lugar de definir varias variables.
  
  Sintxis:

  <nombre_arreglo>[];

  Ej.
    let numerosArreglo[];

  Nota:
    La cantidad de elementos depende de cuantos datos 
    se agrguen al arreglo.

 * MODIFICACION DE LOS VALORES DE UN ARREGLO 
 
 let numerosArreglo[];

 // modificacion valores
 
 numerosArreglo[0] = 10;
 numerosArreglo[4] = 50;

 No es necesario modificar todos los valores del arreglo 
 Los valores no inicializados tiene el valor undefined.

 * LEER LOS VALORES DE UN ARREGLO 

 let numerosArreglo[];

 // modificamos algunos valores 
 numerosArreglo[0] = 10;
 numerosArreglo[4] = 40;

 // leemos los valores del arreglo;
  
  console.log(numerosArreglo[0]); -> 10
  console.log(numerosArreglo[1]); -> undefined
  console.log(numerosArreglo[4]); -> 50;

 
 * */

// Arreglos en JS 

let numerosArreglos = [];

// modificamos los valores

numerosArreglos[0] = 13;
numerosArreglos[1] = 21;
numerosArreglos[4] = "Hola";

// leer valores

console.log(`Elemento 1 [0]: ${numerosArreglos[0]}`);
console.log(`Elemento 2 [1]: ${numerosArreglos[1]}`);
console.log(`Elemento 3 [2]: ${numerosArreglos[2]}`);
console.log(`Elemento 5 [4]: ${numerosArreglos[4]}`);


