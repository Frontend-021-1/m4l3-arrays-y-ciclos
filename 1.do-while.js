/* 
Usa un ciclo do...while para pedirle al usuario que introduzca un número
(puedes usar prompt() si estás en el navegador).

La condición debe ser que el número introducido sea menor o igual a 10.

El ciclo debe repetirse mientras el número sea inválido (es decir, sea mayor
a 10).
*/
let numero;

do {
  numero = parseInt(prompt('Introduce un número'));
} while (numero > 10);
