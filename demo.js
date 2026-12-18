const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const {
  catalogo,
  listarCatalogo,
  contarServicios,
  buscarServicio,
  rutaDeServicio,
  precioPaquete
} = require("./src/dominio/catalogo");

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ":" + (m < 10 ? "0" + m : m);
}

console.log("1 Catalogo de servicios");
listarCatalogo(catalogo, 0);
console.log("Servicios: " + contarServicios(catalogo));

console.log("");
console.log("2 Simulacion de la manana");

const llegadas = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", llegada: 480 },
  { mascota: "Max", tipo: "General", motivo: "Revisión de piel", llegada: 485 },
  { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", llegada: 490 },
  { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", llegada: 500 },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", llegada: 505 },
  { mascota: "Nala", tipo: "General", motivo: "Desparasitación", llegada: 520 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", llegada: 540 }
];

const recepcion = new Recepcion();
const editor = new Editor();
let reloj = llegadas[0].llegada;
let siguienteLlegada = 0;
let atendidos = 0;
let pendiente = null;

let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;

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

    if (turno.mascota === "Nala") {
      pendiente = atencion;
    } else {
      editor.agregar(turno.mascota, atencion);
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

console.log("Espera promedio urgencias: " + (sumaUrgencias / cantidadUrgencias).toFixed(2) + " min");
console.log("Espera promedio generales: " + (sumaGenerales / cantidadGenerales).toFixed(2) + " min");

console.log("");
console.log("3 Correccion con deshacer y rehacer");

function contar(mascota) {
  const historial = editor.registro.historiales.get(mascota);
  if (historial === undefined) {
    return 0;
  }
  return historial.obtenerTamanio();
}

editor.agregar("Rocky", pendiente);
console.log("Se registro la atencion de Nala en Rocky por error");
console.log("Atenciones de Rocky: " + contar("Rocky"));

editor.deshacer();
console.log("Deshacer");
console.log("Atenciones de Rocky: " + contar("Rocky"));

editor.rehacer();
console.log("Rehacer");
console.log("Atenciones de Rocky: " + contar("Rocky"));

editor.deshacer();
console.log("Deshacer otra vez");
console.log("Atenciones de Rocky: " + contar("Rocky"));

editor.agregar("Nala", pendiente);
console.log("Se registro la atencion en Nala");
console.log("Atenciones de Nala: " + contar("Nala"));

console.log("");
console.log("4 Historiales finales");
let total = 0;
for (const [mascota, historial] of editor.registro.historiales) {
  console.log(mascota);
  historial.recorrer(function (a) {
    console.log("  " + a.hora + " - " + a.motivo + " - espera " + a.espera + " min");
  });
  total = total + historial.obtenerTamanio();
}
console.log("Atenciones registradas: " + total);

console.log("");
console.log("5 Busqueda de servicio y paquete");
const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
console.log("Servicio: " + servicio.nombre + " $" + servicio.precio.toLocaleString("es-CO"));
console.log("Ruta: " + ruta.join(" > "));
const cirugias = catalogo.subcategorias[1];
console.log("Paquete Cirugias con 10% de descuento: $" + precioPaquete(cirugias).toLocaleString("es-CO"));