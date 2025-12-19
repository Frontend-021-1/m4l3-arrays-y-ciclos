/* 
Imagina que tienes un edificio de departamentos 
El edificio tiene 3 pisos
En cada piso hay 2 puertas
Recorreremos el edificio con un ciclo for anidado
*/

const edificio = [
  ['Piso 0 - Puerta A', 'Piso 0 - Puerta B'],
  ['Piso 1 - Puerta A', 'Piso 1 - Puerta B'],
  ['Piso 2 - Puerta A', 'Piso 2 - Puerta B'],
];

console.log('---- Recorriendo el edificio ----');

// Ciclo For Externo
for (let i = 0; i < edificio.length; i++) {
  console.log(`Entrando al Piso ${i}...`);

  // Ciclo for Interno (Recorre cada puerta del piso)
  for (let j = 0; j < edificio[i].length; j++) {
    const depto = edificio[i][j];
    console.log(`Tocando el timbre en: ${depto}`);
  }

  console.log(`Fin del piso ${i}\n`);
}

/* 
El paso a paso 🚶‍♂️

1. i = 0 (Piso 0). Entrando al ciclo externo
  2. j = 0. Imprime "Piso 0 - Puerta A"
  3. j = 1. Imprime "Piso 0 - Puerta B"
  4. j llega al final (condición de fin de ciclo)
5. i = 1 (Piso 1). Se repite el proceso anterior...
*/
