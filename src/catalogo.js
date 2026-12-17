const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total = total + contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel) {
  console.log(" ".repeat(nivel * 2) + categoria.nombre);
  for (const servicio of categoria.servicios) {
    console.log(" ".repeat((nivel + 1) * 2) + "- " + servicio.nombre + " $" + servicio.precio.toLocaleString("es-CO"));
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  let maxima = 0;
  for (const sub of categoria.subcategorias) {
    const p = profundidad(sub);
    if (p > maxima) {
      maxima = p;
    }
  }
  return 1 + maxima;
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };

console.log("Catalogo original");
listarCatalogo(catalogo, 0);
console.log("Servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

console.log("");
console.log("Cirugias:", contarServicios(catalogo.subcategorias[1]));

const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Examen de ojos", precio: 95000 }],
  subcategorias: []
});

console.log("");
console.log("Catalogo con Oftalmologia");
listarCatalogo(catalogo, 0);
console.log("Servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));