let nombre = document.getElementById('nombre');
let apellido = document.getElementById('apellido');

nombre.addEventListener('focus', (evento) => {
  evento.target.style.background = 'blue';
});

nombre.addEventListener('blur', (evento) => {
  evento.target.style.background = '';
});


apellido.addEventListener('focus', (evento) => {
  evento.target.style.background = 'blue';
});

apellido.addEventListener('blur', (evento) => {
  evento.target.style.background = '';
});




