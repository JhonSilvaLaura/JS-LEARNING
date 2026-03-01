
let variableGlobal = 5;

// modificar valor 

variableGlobal = 10;

function miFuncion(variableLocal) {
  console.log(variableLocal);

  variableGlobal = 20;
}

miFuncion(variableGlobal);

