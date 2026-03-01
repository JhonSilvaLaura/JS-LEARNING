/*
=====================================================
CONTROL DE FLUJO EN JAVASCRIPT (IF, ELSE, SWITCH)
=====================================================

En esta sección se aplican las principales sentencias
condicionales de JavaScript. Estas estructuras permiten
tomar decisiones dentro del programa según se cumpla
o no una condición.

-----------------------------------------------------
1. SENTENCIA IF
-----------------------------------------------------
La sentencia if se usa cuando queremos ejecutar un
bloque de código SOLO si una condición es verdadera.

Sintaxis general:
if (condición) {
  // código a ejecutar si la condición es true
}

Ejemplo típico:
- Validar si un número es mayor que otro
- Verificar si una edad es mayor o igual a 18
- Comprobar si una variable tiene cierto valor

-----------------------------------------------------
2. SENTENCIA IF ELSE
-----------------------------------------------------
La estructura if else permite manejar dos caminos:
- Uno si la condición es verdadera
- Otro si la condición es falsa

Sintaxis general:
if (condición) {
  // se ejecuta si es true
} else {
  // se ejecuta si es false
}

Se usa cuando SIEMPRE debe ejecutarse una acción,
independientemente del resultado de la condición.

-----------------------------------------------------
3. SENTENCIA IF - ELSE IF - ELSE
-----------------------------------------------------
Esta estructura se usa cuando existen VARIAS condiciones
y solo una de ellas debe ejecutarse.

Sintaxis general:
if (condición1) {
  // se ejecuta si condición1 es true
} else if (condición2) {
  // se ejecuta si condición2 es true
} else {
  // se ejecuta si ninguna condición anterior se cumple
}

Es común en casos como:
- Clasificar notas
- Evaluar rangos de valores
- Determinar estados o categorías

-----------------------------------------------------
4. OPERADOR TERNARIO
-----------------------------------------------------
El operador ternario es una forma corta de escribir
un if else simple en UNA SOLA LÍNEA.

Sintaxis:
condición ? valorSiTrue : valorSiFalse;

Se utiliza cuando:
- La lógica es sencilla
- Se quiere escribir código más compacto
- Se asigna un valor según una condición

NO es recomendable usarlo cuando la lógica es compleja.

-----------------------------------------------------
5. EJEMPLO: MAYOR DE EDAD
-----------------------------------------------------
Uno de los ejemplos más comunes de condicionales es
verificar si una persona es mayor o menor de edad.

Regla general:
- Si edad >= 18 → Mayor de edad
- Si edad < 18 → Menor de edad

Este ejemplo refuerza el uso de:
- Comparadores
- if / else
- Lógica condicional básica

-----------------------------------------------------
6. EJEMPLO: DÍA DE LA SEMANA CON IF ELSE
-----------------------------------------------------
Se puede usar if else para determinar el día de la semana
según un número (por ejemplo del 1 al 7).

Este tipo de lógica demuestra:
- Uso de múltiples condiciones
- Validación de valores
- Control de flujo secuencial

-----------------------------------------------------
7. SENTENCIA SWITCH
-----------------------------------------------------
La sentencia switch se usa cuando se compara UNA MISMA
variable contra VARIOS valores posibles.

Sintaxis general:
switch (variable) {
  case valor1:
    // código
    break;
  case valor2:
    // código
    break;
  default:
    // código si no coincide ningún caso
}

Ventajas:
- Código más ordenado que muchos if else
- Más legible cuando hay muchas opciones
- Ideal para menús y opciones fijas

-----------------------------------------------------
8. SWITCH VS IF ELSE
-----------------------------------------------------
IF ELSE:
- Mejor para rangos de valores
- Condiciones complejas
- Comparaciones con operadores lógicos

SWITCH:
- Mejor para valores exactos
- Menús
- Opciones numéricas o string fijas

-----------------------------------------------------
CONCLUSIÓN
-----------------------------------------------------
Las estructuras condicionales son la base de la lógica
en programación. Dominar if, else, ternario y switch
permite crear programas que toman decisiones reales
según los datos que reciben.

Este archivo demuestra comprensión del control de flujo
y su correcta aplicación en JavaScript.
=====================================================
*/



// -----------------------------------------------------
// 1. SENTENCIA IF
// -----------------------------------------------------
let numero = 10;

if (numero > 5) {
  console.log("IF: El número es mayor que 5");
}

// -----------------------------------------------------
// 2. SENTENCIA IF ELSE
// -----------------------------------------------------
let edad = 16;

if (edad >= 18) {
  console.log("IF ELSE: Eres mayor de edad");
} else {
  console.log("IF ELSE: Eres menor de edad");
}

// -----------------------------------------------------
// 3. SENTENCIA IF - ELSE IF - ELSE
// -----------------------------------------------------
let nota = 14;

if (nota >= 18) {
  console.log("IF ELSE IF: Excelente");
} else if (nota >= 11) {
  console.log("IF ELSE IF: Aprobado");
} else {
  console.log("IF ELSE IF: Desaprobado");
}

// -----------------------------------------------------
// 4. OPERADOR TERNARIO
// -----------------------------------------------------
let edad2 = 20;

let mensaje = edad2 >= 18 ? "TERNARIO: Mayor de edad" : "TERNARIO: Menor de edad";
console.log(mensaje);

// -----------------------------------------------------
// 5. EJEMPLO MAYOR DE EDAD
// -----------------------------------------------------
let edad3 = 17;

if (edad3 >= 18) {
  console.log("EJEMPLO: Puede votar");
} else {
  console.log("EJEMPLO: No puede votar");
}

// -----------------------------------------------------
// 6. DÍA DE LA SEMANA CON IF ELSE
// -----------------------------------------------------
let dia = 3;

if (dia === 1) {
  console.log("Día: Lunes");
} else if (dia === 2) {
  console.log("Día: Martes");
} else if (dia === 3) {
  console.log("Día: Miércoles");
} else if (dia === 4) {
  console.log("Día: Jueves");
} else if (dia === 5) {
  console.log("Día: Viernes");
} else if (dia === 6) {
  console.log("Día: Sábado");
} else if (dia === 7) {
  console.log("Día: Domingo");
} else {
  console.log("Día inválido");
}

// -----------------------------------------------------
// 7. SENTENCIA SWITCH
// -----------------------------------------------------
let diaSwitch = 5;

switch (diaSwitch) {
  case 1:
    console.log("Switch: Lunes");
    break;
  case 2:
    console.log("Switch: Martes");
    break;
  case 3:
    console.log("Switch: Miércoles");
    break;
  case 4:
    console.log("Switch: Jueves");
    break;
  case 5:
    console.log("Switch: Viernes");
    break;
  case 6:
    console.log("Switch: Sábado");
    break;
  case 7:
    console.log("Switch: Domingo");
    break;
  default:
    console.log("Switch: Día inválido");
}

// -----------------------------------------------------
// 8. EJERCICIO SWITCH (MENÚ)
// -----------------------------------------------------
let opcion = 2;

switch (opcion) {
  case 1:
    console.log("Menú: Sumar");
    break;
  case 2:
    console.log("Menú: Restar");
    break;
  case 3:
    console.log("Menú: Multiplicar");
    break;
  case 4:
    console.log("Menú: Dividir");
    break;
  default:
    console.log("Menú: Opción no válida");
}

