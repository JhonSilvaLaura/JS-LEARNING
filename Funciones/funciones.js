/*
 *  DEFINICION DE FUNCIONES
 
 Una funcion es un bloque de codigo reutilizable
 que realiza una  tarea en particular

 Una funcion puede tener parametros de entrada y tambien
 puede devolver un valor de salida 

 Tanto los valores  de entrada, como los valores de salida de una 
 funcion son opcionales.

 * FUNCION DE MANERA VISUAL
 

 Ej. funcion para sumar dos valores

 * NECESIDAD DE LAS FUNCIONES
 
 Un programa de muchas lineas de codigo 
 buscaremos dividirlo en funciones mas pequenias ,
 con abjetivos muy claros.

 Sintaxis de una funcion: 

 function <nombre_funcion> (<parametro>){
  // cuerpo de la funcion 
  return <valor_retorno>
 }


 * DECLARACION Y USO DE UNA FUNCION 
 
 1. Declaracion: funcion imprimir(parametro){
  console.log(parametro);
 }

 2. Llamdo funcion: 
      imprimir(100);
      imprimir(200);



 * */

function saludar(mensaje) {
  console.log(mensaje);
}


saludar("Hola");

// funciones 

function sumar(a, b) {
  let resultado = a + b;
  return resultado;
}

var sumar = sumar(15, 12);
console.log(`La suma es : ${sumar}`);


