const Nodo = require("../src/Nodo");

// Atenciones de Lola
const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
};

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000
};

// Crear los nodos
const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// Enlazar en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// Referencia al primero
const cabeza = nodo1;

// Recorrido: imprimir cada atención
console.log("Historial de Lola:");
let actual = cabeza;
while (actual !== null) {
  console.log(
    actual.dato.fecha + " - " +
    actual.dato.motivo + " - " +
    actual.dato.veterinario + " - $" +
    actual.dato.costo
  );
  actual = actual.siguiente;
}

// Otro recorrido: costo total
let total = 0;
actual = cabeza;
while (actual !== null) {
  total = total + actual.dato.costo;
  actual = actual.siguiente;
}
console.log("Costo total: $" + total.toLocaleString("es-CO"));

// Perder un enlace a propósito
nodo1.siguiente = null;

console.log("Historial después de perder el enlace:");
actual = cabeza;
while (actual !== null) {
  console.log(actual.dato.fecha + " - " + actual.dato.motivo);
  actual = actual.siguiente;
}