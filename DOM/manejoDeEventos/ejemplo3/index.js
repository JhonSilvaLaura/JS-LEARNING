function entrar() {
  alert("Entrando a la pagina web");
  let texto = '';
  if (navigator.cookieEnabled) {
    texto = 'las cookies estan habilitadas';
  } else {
    texto = 'las cookies esta inhabilitadas';
  }
  document.getElementById('mostrar').innerHTML = texto;
}
