// Solicitar cantidad de pacientes
let cantidadPacientes = parseInt(prompt("¿Cuántos pacientes fueron atendidos hoy?"));

// Validación básica
while (isNaN(cantidadPacientes) || cantidadPacientes <= 0) {
    cantidadPacientes = parseInt(prompt("Ingrese un número válido de pacientes:"));
}

let pacientes = [];

// Cargar datos de los pacientes
for (let i = 0; i < cantidadPacientes; i++) {
    let nombre = prompt("Nombre del paciente " + (i + 1) + ":");

    let edad = parseInt(prompt("Edad de " + nombre + ":"));
    while (isNaN(edad) || edad <= 0) {
        edad = parseInt(prompt("Ingrese una edad válida para " + nombre + ":"));
    }

    let peso = parseFloat(prompt("Peso de " + nombre + " (kg):"));
    while (isNaN(peso) || peso <= 0) {
        peso = parseFloat(prompt("Ingrese un peso válido para " + nombre + ":"));
    }

    let sexo = prompt("Sexo de " + nombre + " (M/F):").toUpperCase();
    while (sexo !== "M" && sexo !== "F") {
        sexo = prompt("Ingrese sexo válido (M/F) para " + nombre + ":").toUpperCase();
    }

    let paciente = {
        nombre: nombre,
        edad: edad,
        peso: peso,
        sexo: sexo
    };

    pacientes.push(paciente);
}

// Función para calcular promedio de peso
function calcularPromedioPeso(lista) {
    let suma = 0;

    for (let p of lista) {
        suma += p.peso;
    }

    return suma / lista.length;
}

// Función para calcular promedio por sexo
function calcularPromedioPorSexo(lista, sexo) {
    let suma = 0;
    let contador = 0;

    for (let p of lista) {
        if (p.sexo === sexo) {
            suma += p.peso;
            contador++;
        }
    }

    if (contador === 0) {
        return 0;
    }

    return suma / contador;
}

// Cálculos
let promedioGeneral = calcularPromedioPeso(pacientes);
let promedioHombres = calcularPromedioPorSexo(pacientes, "M");
let promedioMujeres = calcularPromedioPorSexo(pacientes, "F");

// Mostrar en consola
console.log("Listado de pacientes:");
console.table(pacientes);

console.log("Promedio general de peso:", promedioGeneral.toFixed(2), "kg");
console.log("Promedio peso hombres:", promedioHombres.toFixed(2), "kg");
console.log("Promedio peso mujeres:", promedioMujeres.toFixed(2), "kg");

// Mostrar en HTML
let html = "<h2>Listado de Pacientes</h2><ul>";

for (let p of pacientes) {
    html += `<li>
        Nombre: ${p.nombre} | 
        Edad: ${p.edad} | 
        Peso: ${p.peso} kg | 
        Sexo: ${p.sexo}
    </li>`;
}

html += "</ul>";

html += `<h3>Promedios de Peso</h3>
<p>Promedio general: <strong>${promedioGeneral.toFixed(2)} kg</strong></p>
<p>Promedio hombres: <strong>${promedioHombres.toFixed(2)} kg</strong></p>
<p>Promedio mujeres: <strong>${promedioMujeres.toFixed(2)} kg</strong></p>`;

document.getElementById("resultado").innerHTML = html;