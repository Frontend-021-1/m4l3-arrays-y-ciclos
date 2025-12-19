/* 
Crea un arreglo con los siguientes números: let notas = [85, 92, 78,
95, 88];

Crea una variable llamada sumaNotas inicializada en 0.

Utiliza un ciclo for para recorrer el arreglo notas.

En cada iteración, suma el valor de la nota actual a la variable sumaNotas (esto
es un acumulador). Pista: usa el operador de asignación abreviado +=.

Al finalizar el ciclo, calcula el promedio (sumaNotas / notas.length) e
imprímelo
*/

let notas = [85, 92, 78, 95, 88];
let sumaNotas = 0;

for (let i = 0; i < notas.length; i++) {
  console.log(notas[i]);
  sumaNotas += notas[i];
}
let promedio = sumaNotas / notas.length;

console.log(`Suma de notas: ${sumaNotas}`);
console.log(`Promedio: ${promedio}`);
