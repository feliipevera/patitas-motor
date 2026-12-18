const Cola = require("../src/estructuras/Cola");

const n = 100000;

const cola = new Cola();
console.time("Cola encolar");
for (let i = 0; i < n; i++) {
  cola.encolar({ mascota: "M" + i, tutor: "T", horaLlegada: "08:00", motivo: "Consulta" });
}
console.timeEnd("Cola encolar");

console.time("Cola desencolar");
for (let i = 0; i < n; i++) {
  cola.desencolar();
}
console.timeEnd("Cola desencolar");

const arreglo = [];
console.time("Arreglo push");
for (let i = 0; i < n; i++) {
  arreglo.push({ mascota: "M" + i, tutor: "T", horaLlegada: "08:00", motivo: "Consulta" });
}
console.timeEnd("Arreglo push");

console.time("Arreglo shift");
for (let i = 0; i < n; i++) {
  arreglo.shift();
}
console.timeEnd("Arreglo shift");