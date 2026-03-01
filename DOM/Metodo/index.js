let parrafos = document.getElementsByTagName('p');
console.log("No. parrafos " + parrafos.length);
console.log(parrafos);
alert("FUNCIONA");
for (let i = 0; i < parrafos.length; i++) {
  console.log(`${i + 1} - ${parrafos[i].innerHTML}`);
}
