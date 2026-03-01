let parrafos = document.getElementsByTagName('p');
let elemntos = document.getElementsByClassName("azul");
let elements = document.querySelectorAll(".azul"); // p.azul

console.log(`cantida: ${parrafos.length}`);

//for (let i = 0; i < elemntos.length; i++) {
// console.log(`${i + 1} - ${elemntos[i].innerHTML}`);
//}

for (let e of elements) {
  console.log(`${e.innerHTML}`);
}
