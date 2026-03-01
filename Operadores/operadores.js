/*
=====================================================
 OPERADORES EN JAVASCRIPT - RESUMEN GENERAL
=====================================================

1) Operadores Aritméticos
   +  Suma
   -  Resta
   *  Multiplicación
   /  División
   %  Módulo (residuo)

2) Incremento y Decremento
   ++  Incrementa en 1
   --  Decrementa en 1
   (prefijo y sufijo)

3) Operadores de Asignación
   =    Asignación simple
   +=   Suma y asigna
   -=   Resta y asigna
   *=   Multiplica y asigna
   /=   Divide y asigna
   %=   Módulo y asigna

4) Operadores de Comparación
   ==   Igualdad (NO compara tipo)
   ===  Igualdad estricta (valor y tipo)
   !=   Diferente
   !==  Diferente estricto
   >    Mayor que
   <    Menor que
   >=   Mayor o igual
   <=   Menor o igual

5) Operadores Lógicos
   &&   AND (y)
   ||   OR  (o)
   !    NOT (negación)

6) Valor dentro de un rango
   Se valida usando operadores de comparación + lógicos

7) Precedencia de Operadores
   () → *, / → +, - → comparación → lógicos

=====================================================
*/

// ===============================
// Operadores Aritméticos
// ===============================
let a = 10;
let b = 3;

console.log("Aritméticos");
console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.33
console.log(a % b); // 1

// ===============================
// Incremento y Decremento
// ===============================
let contador = 5;

contador++;
console.log("Incremento:", contador); // 6

contador--;
console.log("Decremento:", contador); // 5

// ===============================
// Operadores de Asignación
// ===============================
let x = 10;

x += 5;
x -= 2;
x *= 2;
x /= 4;

console.log("Asignación:", x);

// ===============================
// Operadores de Comparación
// ===============================
console.log("Comparación");
console.log(5 == "5");    // true
console.log(5 === "5");   // false
console.log(10 > 3);      // true
console.log(4 <= 2);      // false
console.log(5 !== 3);     // true

// ===============================
// Operadores Lógicos
// ===============================
let edad = 20;
let tieneDNI = true;

console.log("Lógicos");
console.log(edad >= 18 && tieneDNI); // true
console.log(edad < 18 || tieneDNI);  // true
console.log(!tieneDNI);              // false

// ===============================
// Valor dentro de un rango
// ===============================
let nota = 15;
let aprobado = nota >= 11 && nota <= 20;

console.log("Dentro de rango:", aprobado); // true

// ===============================
// Precedencia de Operadores
// ===============================
let resultado1 = 10 + 5 * 2;
let resultado2 = (10 + 5) * 2;

console.log("Precedencia sin paréntesis:", resultado1); // 20
console.log("Precedencia con paréntesis:", resultado2); // 30

