/* 
Crea un arreglo: let numeros = [1, 5, 8, 10, 15, 20];

Recorre el arreglo con un ciclo for

Utiliza la sentencia continue para saltar la iteración si el número es par
(numero % 2 === 0)

Imprime solo los números impares
*/

let numeros = [1, 5, 8, 10, 15, 20];

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    continue;
  }
  console.log(numeros[i]);
}

let nombres = ['Leonardo', 'Ana María', 'Eduardo', 'Marcelo'];

for (let i = 0; i < nombres.length; i++) {
  if (nombres[i] === 'Ana María') {
    console.log('Encontré a Ana María 🔍');
    break;
  }
  console.log(`Buscando en: ${nombres[i]}`);
}
