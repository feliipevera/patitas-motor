const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require("../src/dominio/catalogo");

const nombres = ["Rabia", "Gata", "Peluquería"];
for (const nombre of nombres) {
  console.log("Buscar " + nombre + ":", buscarServicio(catalogo, nombre));
  console.log("Ruta " + nombre + ":", rutaDeServicio(catalogo, nombre));
}

const cirugias = catalogo.subcategorias[1];
console.log("Paquete Cirugias:", precioPaquete(cirugias));

const vacia = { nombre: "Vacia", servicios: [], subcategorias: [] };
console.log("Paquete categoria vacia:", precioPaquete(vacia));
console.log("Rango en categoria vacia:", serviciosEnRango(vacia, 0, 1000000));

const enRango = serviciosEnRango(catalogo, 80000, 150000);
console.log("Servicios entre 80000 y 150000:", enRango.length);
for (const servicio of enRango) {
  console.log("  " + servicio.nombre + " $" + servicio.precio);
}

function precioMal(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total = total + servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    total = total + precioMal(sub);
  }
  return total - total * 10 / 100;
}

console.log("Paquete Cirugias con el error:", precioMal(cirugias));