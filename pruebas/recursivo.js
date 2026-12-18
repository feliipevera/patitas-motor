const RegistroClinico = require("../src/dominio/RegistroClinico");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });

registro.registrarAtencion("Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

function esVacuna(a) {
  return a.motivo.includes("Vacunación");
}

for (const [mascota, historial] of registro.historiales) {
  let totalIterativo = 0;
  historial.recorrer(function (a) {
    totalIterativo = totalIterativo + a.costo;
  });

  const buscadoIterativo = historial.buscar(esVacuna);
  const buscadoRecursivo = historial.buscarRecursivo(esVacuna);

  const tamanioOk = historial.tamanioRecursivo() === historial.obtenerTamanio();
  const costoOk = historial.costoTotalRecursivo() === totalIterativo;
  const buscarOk = buscadoRecursivo === buscadoIterativo;

  console.log(mascota);
  console.log("  tamanio: " + (tamanioOk ? "OK" : "ERROR") + " " + historial.tamanioRecursivo());
  console.log("  costo total: " + (costoOk ? "OK" : "ERROR") + " " + historial.costoTotalRecursivo());
  console.log("  buscar: " + (buscarOk ? "OK" : "ERROR"));
  console.log("  al reves:");
  historial.imprimirAlReves();
}

console.log("");
console.log("Prueba con 100000 atenciones");
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ fecha: "01/01", motivo: "Consulta", veterinario: "Dra. Ríos", costo: 1 });
}
console.log("Tamanio iterativo:", grande.obtenerTamanio());

try {
  console.log("Tamanio recursivo:", grande.tamanioRecursivo());
} catch (error) {
  console.log("Error:", error.name + " - " + error.message);
}