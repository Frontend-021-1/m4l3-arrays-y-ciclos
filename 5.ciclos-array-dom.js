let estudiantes = [
  'Juan',
  'Pedro',
  'Ana',
  'María',
  'Vladimir',
  'Natalia',
  'Manuel',
  'Eduardo',
];

let notas = [4.5, 6.7, 7, 6.4, 7, 4.4, 6.8, 6.8];

let tableBody = document.getElementById('tableBody');

for (let i = 0; i < estudiantes.length; i++) {
  console.log(`Estudiante: ${estudiantes[i]} - Nota: ${notas[i]}`);

  tableBody.innerHTML += `
            <tr>
              <th scope="row">${i}</th>
              <td>${estudiantes[i]}</td>
              <td>${notas[i]}</td>
            </tr>
  `;
}
