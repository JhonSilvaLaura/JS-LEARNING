/*
 *  USO DE MATRICES
 
 Una matriz es un arreglo de 2 dimensiones.

 Sintaxis: 
  let <nombre_matriz>[[],[]];


  Ej.
    let matriz[[],[]];

 * */

let matriz = [[], []];

matriz[0][0] = 100;
matriz[0][1] = 200;
matriz[0][2] = 300;

matriz[1][0] = 400;
matriz[1][1] = 500;
matriz[1][2] = 600;

for (let i = 0; i < matriz.length; i++) {
  for (let j = 0; j < matriz[i].length; j++) {
    console.log(`Elemento [${i}][${j}]: ${matriz[i][j]}`);
  }
}

// forma simplificada 

let iMatriz = [[100, 200, 300], [400, 500, 600]];


for (let ren = 0; ren < iMatriz.length; ren++) {
  for (let col = 0; col < matriz[ren].length; col++) {
    console.log(`Elemento [${ren}][${col}]: ${matriz[ren][col]}`);
  }
}




