try {
  let x = 10;
  throw "mi error";
} catch (error) {
  console.log(error);
} finally {
  console.log("Termino de hacer la revision");
}

///================================================================


let resultado = 5;

try {

  if (isNaN(resultado)) throw "Es cadena vacia";
  else if (resultado == "") throw "Es una cadena vacia";
  else if (resultado >= 0) throw "Valor positivo";
  else if (resultado < 0) throw "Valor negativo"
} catch (error) {
  console.log(error);
  console.log(error.name); // undefined
  console.log(error.message);
}
