//let miPromesa = new Promise((resolver, rechazar) => {
//  let expresion = false;
//  if (expresion) {
//    resolver("Resolvio correcto");
//  } else {
//    rechazar("Se produjo un error");
//  }
//});

//miPromesa.then(valor => console.log(valor)).catch(error => console.log(error));

let promesa = new Promise((resolver) => {
  setTimeout(() => {
    resolver("Saludos con promesa y timeout")
  }, 3000);
})

promesa.then(valor => console.log(valor));

// async indica que una funcion regresa una promesa 
async function miFuncionPromesa() {
  return 'Saludo con promesa y async';
}

miFuncionPromesa().then(valor => console.log(valor));

// async/await(va a procesar una respuesta) 
async function funcionConPromesa() {
  let miPromesa = new Promise((resolver) => {
    resolver("Promesa con await");
  })
  console.log(await miPromesa);
}

funcionConPromesa();


// promesas , await , async y setTimeout
async function funcionPromesaAwaitYTimeout() {
  let miPromesa = new Promise((resolver) => {
    setTimeout(() => {
      resolver("promesa con await y timeout");
    }, 6000);
  })
  console.log(await miPromesa);
}

funcionPromesaAwaitYTimeout();
