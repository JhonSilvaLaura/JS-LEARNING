/*
=========================================================
 FUNCIONES INCORPORADAS EN JAVASCRIPT (BUILT-IN)
=========================================================

JavaScript trae funciones y métodos incorporados que nos
facilitan el trabajo con textos (strings) y números (numbers).
Estas funciones NO las creamos nosotros, ya vienen listas.

---------------------------------------------------------
1️⃣ SUBCADENAS (extraer partes de una cadena)
---------------------------------------------------------

let texto = "Hola Mundo";

// substring(inicio, fin) -> extrae desde inicio hasta fin (sin incluir fin)
texto.substring(0, 4);   // "Hola"

// substr(inicio, cantidad) -> cantidad de caracteres (OBSOLETO)
texto.substr(0, 4);      // "Hola"

// slice(inicio, fin) -> similar a substring, PERMITE negativos
texto.slice(0, 4);       // "Hola"
texto.slice(-5);         // "Mundo"

Se usan mucho para validar textos, recortar nombres, etc.

---------------------------------------------------------
2️⃣ CONCATENACIÓN DE CADENAS
---------------------------------------------------------

let nombre = "Juan";
let apellido = "Perez";

// Forma clásica
nombre + " " + apellido;  // "Juan Perez"

// concat()
nombre.concat(" ", apellido); // "Juan Perez"

// Template Strings (FORMA MODERNA Y RECOMENDADA)
`${nombre} ${apellido}`; // "Juan Perez"

---------------------------------------------------------
3️⃣ CONVERTIR CADENA A NÚMERO
---------------------------------------------------------

let numTexto = "100";

// Number()
Number(numTexto);   // 100

// parseInt() -> enteros
parseInt("50");     // 50

// parseFloat() -> decimales
parseFloat("3.14"); // 3.14

Muy usado cuando recibes datos de inputs HTML.

---------------------------------------------------------
4️⃣ CONVERTIR NÚMERO A CADENA
---------------------------------------------------------

let numero = 200;

// String()
String(numero);     // "200"

// toString()
numero.toString();  // "200"

---------------------------------------------------------
5️⃣ VALOR ABSOLUTO
---------------------------------------------------------

Math.abs(-10); // 10
Math.abs(10);  // 10

 Sirve para eliminar negativos (distancias, diferencias, etc).

---------------------------------------------------------
6️⃣ REDONDEO Y TRUNCADO
---------------------------------------------------------

let decimal = 5.7;

// Redondeo normal
Math.round(decimal); // 6

// Redondear hacia arriba
Math.ceil(decimal);  // 6

// Redondear hacia abajo
Math.floor(decimal); // 5

// Eliminar decimales (TRUNCAR)
Math.trunc(decimal); // 5

---------------------------------------------------------
7️⃣ OTRAS FUNCIONES IMPORTANTES (EXTRA)
---------------------------------------------------------

// Longitud de una cadena
"Hola".length; // 4

// Convertir a mayúsculas y minúsculas
"hola".toUpperCase(); // "HOLA"
"HOLA".toLowerCase(); // "hola"

// Buscar texto
"Hola Mundo".includes("Mundo"); // true
"Hola Mundo".indexOf("Mundo");  // 5

// Reemplazar texto
"Hola Mundo".replace("Mundo", "JS"); // "Hola JS"

// Eliminar espacios
"  Hola  ".trim(); // "Hola"

// Repetir texto
"Hi ".repeat(3); // "Hi Hi Hi "

---------------------------------------------------------
8️⃣ FUNCIONES MATEMÁTICAS ÚTILES
---------------------------------------------------------

Math.max(1, 5, 10); // 10
Math.min(1, 5, 10); // 1

// Número aleatorio entre 0 y 1
Math.random();

// Número aleatorio entre 1 y 10
Math.floor(Math.random() * 10) + 1;

---------------------------------------------------------
 RESUMEN RÁPIDO
---------------------------------------------------------
✔ Strings: substring, slice, concat, length, replace, trim
✔ Números: Number, parseInt, parseFloat
✔ Math: abs, round, ceil, floor, trunc, random

Estas funciones se usan TODO el tiempo en proyectos reales
(frontend, backend, validaciones, formularios, etc).
=========================================================
*/
// ===============================
// 1️⃣ SUBCADENAS
// ===============================

let texto = "Bienvenido a JavaScript";

console.log(texto.substring(0, 10)); // Bienvenido
console.log(texto.slice(13));        // JavaScript
console.log(texto.slice(-10));       // JavaScript

// ===============================
// 2️⃣ CONCATENACIÓN
// ===============================
let nombre = "Carlos";
let edad = 25;

console.log("Nombre: " + nombre + ", Edad: " + edad);
console.log(`Nombre: ${nombre}, Edad: ${edad}`);

// ===============================
// 3️⃣ CADENA → NÚMERO
// ===============================
let precioTexto = "150";

let precio1 = Number(precioTexto);
let precio2 = parseInt("20.5");
let precio3 = parseFloat("20.5");

console.log(precio1 + 50); // 200
console.log(precio2);      // 20
console.log(precio3);      // 20.5

// ===============================
// 4️⃣ NÚMERO → CADENA
// ===============================
let total = 300;

console.log(total.toString());
console.log(String(total));

// ===============================
// 5️⃣ VALOR ABSOLUTO
// ===============================
let diferencia = -15;

console.log(Math.abs(diferencia)); // 15

// ===============================
// 6️⃣ REDONDEO Y TRUNCADO
// ===============================
let nota = 14.6;

console.log(Math.round(nota)); // 15
console.log(Math.ceil(nota));  // 15
console.log(Math.floor(nota)); // 14
console.log(Math.trunc(nota)); // 14

// ===============================
// 7️⃣ LONGITUD DE CADENA
// ===============================
let password = "abc123";

console.log(password.length); // 6

// ===============================
// 8️⃣ MAYÚSCULAS / MINÚSCULAS
// ===============================
let mensaje = "Hola Mundo";

console.log(mensaje.toUpperCase());
console.log(mensaje.toLowerCase());

// ===============================
// 9️⃣ BUSCAR TEXTO
// ===============================
let frase = "Aprendiendo JavaScript";

console.log(frase.includes("Java"));  // true
console.log(frase.indexOf("Java"));   // 12

// ===============================
// REEMPLAZAR TEXTO
// ===============================
let saludo = "Hola Juan";

console.log(saludo.replace("Juan", "Pedro"));

// ===============================
// 1️⃣1️⃣ ELIMINAR ESPACIOS
// ===============================
let email = "  correo@gmail.com  ";

console.log(email.trim());

// ===============================
// 1️⃣2️⃣ REPETIR TEXTO
// ===============================
console.log("Hola ".repeat(3));

// ===============================
// 1️⃣3️⃣ FUNCIONES MATEMÁTICAS EXTRA
// ===============================
console.log(Math.max(10, 5, 20)); // 20
console.log(Math.min(10, 5, 20)); // 5

let aleatorio = Math.floor(Math.random() * 10) + 1;
console.log(aleatorio);

// ===============================
// 📌 EJEMPLO REAL COMPLETO
// ===============================
let precioInput = "99.99";

let precioFinal = parseFloat(precioInput);
precioFinal = Math.round(precioFinal);

console.log(`El precio final es: ${precioFinal} soles`);

