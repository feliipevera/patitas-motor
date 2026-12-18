const Recepcion = require("./dominio/Recepcion");
const Editor = require("./dominio/Editor");

const llegadas = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", llegada: 480 },
  { mascota: "Max", tipo: "General", motivo: "Revisión de piel", llegada: 485 },
  { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", llegada: 490 },
  { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", llegada: 500 },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", llegada: 505 },
  { mascota: "Nala", tipo: "General", motivo: "Desparasitación", llegada: 520 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", llegada: 540 }
];

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ":" + (m < 10 ? "0" + m : m);
}

const recepcion = new Recepcion();
const editor = new Editor();
let reloj = llegadas[0].llegada;
let siguienteLlegada = 0;
let atendidos = 0;

let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;

console.log("Reporte de atencion");

while (atendidos < llegadas.length) {
  while (siguienteLlegada < llegadas.length && llegadas[siguienteLlegada].llegada <= reloj) {
    recepcion.registrarLlegada(llegadas[siguienteLlegada]);
    siguienteLlegada++;
  }

  const turno = recepcion.llamarSiguiente();

  if (turno === null) {
    reloj = llegadas[siguienteLlegada].llegada;
  } else {
    const espera = reloj - turno.llegada;
    console.log(
      turno.mascota + " - " + turno.tipo +
      " - llegada " + aHora(turno.llegada) +
      " - atencion " + aHora(reloj) +
      " - espera " + espera + " min"
    );

    const atencion = {
      mascota: turno.mascota,
      motivo: turno.motivo,
      hora: aHora(reloj),
      espera: espera
    };

    let destino = turno.mascota;
    if (turno.mascota === "Nala") {
      destino = "Rocky";
    }

    editor.agregar(destino, atencion);

    if (destino !== atencion.mascota) {
      console.log("Error: la atencion de " + atencion.mascota + " se registro en " + destino);
      editor.deshacer();
      console.log("Se deshizo el registro equivocado");
      editor.agregar(atencion.mascota, atencion);
      console.log("Se registro en " + atencion.mascota);
    }

    if (turno.tipo === "Urgencia") {
      sumaUrgencias = sumaUrgencias + espera;
      cantidadUrgencias++;
    } else {
      sumaGenerales = sumaGenerales + espera;
      cantidadGenerales++;
    }
    reloj = reloj + 20;
    atendidos++;
  }
}

console.log("");
console.log("Espera promedio urgencias: " + (sumaUrgencias / cantidadUrgencias).toFixed(2) + " min");
console.log("Espera promedio generales: " + (sumaGenerales / cantidadGenerales).toFixed(2) + " min");

console.log("");
console.log("Historial actualizado");
let totalRegistradas = 0;
for (const [mascota, historial] of editor.registro.historiales) {
  console.log(mascota);
  historial.recorrer(function (a) {
    console.log("  " + a.hora + " - " + a.motivo + " - espera " + a.espera + " min");
  });
  totalRegistradas = totalRegistradas + historial.obtenerTamanio();
}
console.log("Atenciones registradas: " + totalRegistradas);

console.log("");
const nadie = recepcion.llamarSiguiente();
if (nadie === null) {
  console.log("La sala esta vacia no hay nadie para llamar");
}