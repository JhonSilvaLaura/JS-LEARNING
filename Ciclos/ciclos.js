/*
=====================================================
BUCLES EN JAVASCRIPT (WHILE, DO WHILE, FOR)
=====================================================

Los ciclos o bucles permiten ejecutar un bloque de código
VARIAS VECES mientras se cumpla una condición.
Son fundamentales para trabajar con:
- Repeticiones
- Contadores
- Acumuladores
- Arreglos
- Automatización de tareas

-----------------------------------------------------
37. CICLO WHILE
-----------------------------------------------------
El ciclo while evalúa la condición ANTES de ejecutar
el bloque de código.

Si la condición es falsa desde el inicio,
el código NO se ejecuta ni una sola vez.

Sintaxis general:
while (condición) {
  // código a repetir
}

Se usa cuando:
- No se sabe exactamente cuántas veces se repetirá
- La repetición depende de una condición dinámica

Importante:
- La condición debe cambiar dentro del ciclo
- Si no cambia, se produce un bucle infinito

-----------------------------------------------------
38. CICLO DO WHILE
-----------------------------------------------------
El ciclo do while ejecuta el bloque de código
AL MENOS UNA VEZ, sin importar si la condición es falsa.

La condición se evalúa DESPUÉS de la ejecución.

Sintaxis general:
do {
  // código a repetir
} while (condición);

Se usa cuando:
- El código debe ejecutarse mínimo una vez
- Se valida la condición al final (ejemplo: menús)

-----------------------------------------------------
39. CICLO FOR
-----------------------------------------------------
El ciclo for se utiliza cuando se conoce la cantidad
de veces que se repetirá el código.

Sintaxis general:
for (inicialización; condición; incremento) {
  // código a repetir
}

Componentes:
- Inicialización: se ejecuta una sola vez
- Condición: se evalúa antes de cada iteración
- Incremento: se ejecuta después de cada iteración

Es el ciclo más usado para:
- Recorrer arreglos
- Contadores
- Repeticiones controladas

-----------------------------------------------------
40. EJERCICIO CICLO FOR
-----------------------------------------------------
Ejercicio típico:
- Imprimir números
- Contar del 1 al 10
- Recorrer un arreglo

Este ejercicio refuerza:
- Control del contador
- Uso correcto de la condición
- Incrementos o decrementos

-----------------------------------------------------
41. EJERCICIO IMPRIMIR DE 3 EN 3
-----------------------------------------------------
Este ejercicio consiste en:
- Iniciar un contador
- Incrementarlo de 3 en 3
- Mostrar cada valor

Ejemplo conceptual:
3, 6, 9, 12, 15, ...

Sirve para entender:
- Incrementos personalizados
- Control del flujo del ciclo
- Uso práctico del for o while

-----------------------------------------------------
42. EJERCICIO PROPUESTO: SUMA ACUMULATIVA
-----------------------------------------------------
La suma acumulativa consiste en:
- Usar una variable acumulador
- Ir sumando valores en cada iteración

Concepto clave:
acumulador = acumulador + valorActual

Se utiliza mucho en:
- Totales
- Promedios
- Estadísticas
- Cálculos progresivos

-----------------------------------------------------
43. SOLUCIÓN EJERCICIO SUMA ACUMULATIVA
-----------------------------------------------------
La solución demuestra:
- Uso correcto del acumulador
- Inicialización adecuada
- Actualización dentro del ciclo
- Control del final del bucle

Es uno de los ejercicios MÁS IMPORTANTES
para dominar lógica de programación.

-----------------------------------------------------
44. ACUMULADOR CON WHILE Y DO WHILE
-----------------------------------------------------
Este ejercicio compara:
- Cómo funciona un acumulador con while
- Cómo funciona un acumulador con do while

Diferencia clave:
- while puede no ejecutarse
- do while siempre se ejecuta al menos una vez

Esto ayuda a entender cuándo usar cada ciclo
según el problema a resolver.

-----------------------------------------------------
CONCLUSIÓN
-----------------------------------------------------
Dominar los bucles permite:
- Automatizar tareas repetitivas
- Procesar grandes cantidades de datos
- Crear programas eficientes y limpios

WHILE  → condición antes
DO WHILE → mínimo una ejecución
FOR → repeticiones controladas

Este archivo demuestra dominio de los ciclos
en JavaScript y lógica de programación.
=====================================================
*/



// -----------------------------------------------------
// 1. CICLO WHILE
// -----------------------------------------------------
// Ejecuta el bloque mientras la condición sea verdadera
let contadorWhile = 1;

while (contadorWhile <= 5) {
  console.log("While:", contadorWhile);
  contadorWhile++;
}

// -----------------------------------------------------
// 2. CICLO DO WHILE
// -----------------------------------------------------
// Se ejecuta al menos una vez aunque la condición sea falsa
let contadorDoWhile = 6;

do {
  console.log("Do While:", contadorDoWhile);
  contadorDoWhile++;
} while (contadorDoWhile <= 5);

// -----------------------------------------------------
// 3. CICLO FOR
// -----------------------------------------------------
// Ideal cuando se conoce el número de repeticiones
for (let i = 1; i <= 5; i++) {
  console.log("For:", i);
}

// -----------------------------------------------------
// 4. EJERCICIO CICLO FOR
// -----------------------------------------------------
// Imprimir números del 1 al 10
for (let i = 1; i <= 10; i++) {
  console.log("Ejercicio For:", i);
}

// -----------------------------------------------------
// 5. EJERCICIO IMPRIMIR DE 3 EN 3
// -----------------------------------------------------
// Imprime números incrementando de 3 en 3
for (let i = 3; i <= 30; i += 3) {
  console.log("De 3 en 3:", i);
}

// -----------------------------------------------------
// 6. EJERCICIO SUMA ACUMULATIVA
// -----------------------------------------------------
// Suma los números del 1 al 5
let suma = 0;

for (let i = 1; i <= 5; i++) {
  suma += i; // suma = suma + i
}

console.log("Suma acumulativa (for):", suma);

// -----------------------------------------------------
// 7. SUMA ACUMULATIVA CON WHILE
// -----------------------------------------------------
let sumaWhile = 0;
let iWhile = 1;

while (iWhile <= 5) {
  sumaWhile += iWhile;
  iWhile++;
}

console.log("Suma acumulativa (while):", sumaWhile);

// -----------------------------------------------------
// 8. SUMA ACUMULATIVA CON DO WHILE
// -----------------------------------------------------
let sumaDoWhile = 0;
let iDoWhile = 1;

do {
  sumaDoWhile += iDoWhile;
  iDoWhile++;
} while (iDoWhile <= 5);

console.log("Suma acumulativa (do while):", sumaDoWhile);

