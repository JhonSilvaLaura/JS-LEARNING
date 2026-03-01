const display = document.getElementById('resultado');
let expresion = '';

const botones = document.querySelector('.botones');

botones.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const valor = btn.dataset.valor;
  const accion = btn.dataset.accion;

  // -- Acciones especiales --
  if (accion === 'limpiar') {
    expresion = '';
    display.value = '';
    return;
  }

  if (accion === 'borrar') {
    expresion = expresion.slice(0, -1);
    display.value = expresion;
    return;
  }

  if (accion === 'igual') {
    try {
      // Reemplaza % por /100 antes de evaluar
      const resultado = Function('"use strict"; return (' + expresion.replace(/%/g, '/100') + ')')();
      // Evita decimales infinitos
      expresion = parseFloat(resultado.toFixed(10)).toString();
      display.value = expresion;
    } catch {
      display.value = 'Error';
      expresion = '';
    }
    return;
  }

  // -- Valores normales (números y operadores) --
  if (valor !== undefined) {
    // Evita operadores al inicio (excepto el -)
    const esOperador = ['+', '-', '*', '/'].includes(valor);
    if (esOperador && expresion === '') return;

    // Evita dos operadores seguidos
    const ultimoChar = expresion.slice(-1);
    if (esOperador && ['+', '-', '*', '/'].includes(ultimoChar)) {
      expresion = expresion.slice(0, -1);
    }

    // Evita doble punto en el mismo número
    if (valor === '.') {
      const partes = expresion.split(/[\+\-\*\/]/);
      const ultimo = partes[partes.length - 1];
      if (ultimo.includes('.')) return;
    }

    expresion += valor;
    display.value = expresion;
  }
});

// -- Soporte teclado --
document.addEventListener('keydown', (e) => {
  const teclas = '0123456789+-*/.%';
  if (teclas.includes(e.key)) {
    const btnVirtual = [...document.querySelectorAll('button')]
      .find(b => b.dataset.valor === e.key);
    if (btnVirtual) btnVirtual.click();
  }
  if (e.key === 'Enter') document.querySelector('[data-accion="igual"]').click();
  if (e.key === 'Backspace') document.querySelector('[data-accion="borrar"]').click();
  if (e.key === 'Escape') document.querySelector('[data-accion="limpiar"]').click();
});
