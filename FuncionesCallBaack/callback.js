function miFuncion1() {
  console.log('Funcion1');
}

function miFuncion2() {
  console.log("Funcion2");
}

// Funcion call back 

function imprimir(mensaje) {
  console.log(mensaje);
}

function sumar(op1, op2, funcionCallback) {
  let res = op1 + op2;
  funcionCallback(`Resultado: ${res}`);
}

sumar(5, 6, imprimir);


miFuncion2();
miFuncion1();

// llamadas asincronnas con uso setTimeout 


function miFuncionCallback() {
  console.log("saludo asincrono despues de 3 seg.");
}

setTimeout(miFuncionCallback, 3000);

setTimeout(function() { console.log("Saludo asincrono 2") }, 4000);

setTimeout(() => console.log("saludo asincrono 3"), 5000);

// uso de setinterval 


let reloj = () => {
  let fecha = new Date();
  console.log(`${fecha.getHours()}:${fecha.getMinutes()}:${fecha.getSeconds()}`);
}

setInterval(reloj, 1000);//1 seg. 


