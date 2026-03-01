const forma = document.getElementById('forma');

forma.addEventListener('focus', (evento) => {
  console.log('se cambio a color azul');
  evento.target.style.background = 'blue';
}, true);

forma.addEventListener('blur', (evento) => {
  console.log('se cambio a color blanco');
  evento.target.style.background = '';
}, true);
