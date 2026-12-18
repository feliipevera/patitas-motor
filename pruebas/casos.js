const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function revisar(nombre, lista, esperado) {
  const arreglo = lista.aArreglo();
  let ok =
    JSON.stringify(arreglo) === JSON.stringify(esperado) &&
    lista.tamanio === esperado.length;
  if (esperado.length === 0) {
    ok = ok && lista.cabeza === null && lista.cola === null;
  } else {
    ok =
      ok &&
      lista.cabeza.dato === esperado[0] &&
      lista.cola.dato === esperado[esperado.length - 1] &&
      lista.cola.siguiente === null;
  }
  console.log(nombre + ": " + (ok ? "OK" : "ERROR") + " " + JSON.stringify(arreglo));
}

function crear(datos) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < datos.length; i++) {
    lista.agregarAlFinal(datos[i]);
  }
  return lista;
}

let lista = new ListaEnlazada();
let eliminado = lista.eliminar(function (d) { return d === "A"; });
console.log("Eliminado:", eliminado);
revisar("1 Eliminar en lista vacia", lista, []);

lista = crear(["A"]);
eliminado = lista.eliminar(function (d) { return d === "A"; });
console.log("Eliminado:", eliminado);
revisar("2 Eliminar el unico nodo", lista, []);

lista = crear(["A", "B", "C"]);
eliminado = lista.eliminar(function (d) { return d === "A"; });
console.log("Eliminado:", eliminado);
revisar("3 Eliminar la cabeza", lista, ["B", "C"]);

lista = crear(["A", "B", "C"]);
eliminado = lista.eliminar(function (d) { return d === "C"; });
console.log("Eliminado:", eliminado);
revisar("4 Eliminar la cola", lista, ["A", "B"]);

lista = crear(["A", "B", "C"]);
eliminado = lista.eliminar(function (d) { return d === "Z"; });
console.log("Eliminado:", eliminado);
revisar("5 Eliminar algo que no existe", lista, ["A", "B", "C"]);

lista = crear(["A", "B", "C"]);
lista.insertarDespuesDe(function (d) { return d === "C"; }, "D");
revisar("6 Insertar despues de la cola", lista, ["A", "B", "C", "D"]);

lista = crear(["A", "B", "C"]);
eliminado = lista.eliminar(function (d) { return d === "B"; });
console.log("Eliminado:", eliminado);
revisar("Extra Eliminar nodo intermedio", lista, ["A", "C"]);

lista = crear(["A", "C"]);
lista.insertarDespuesDe(function (d) { return d === "A"; }, "B");
revisar("Extra Insertar en medio", lista, ["A", "B", "C"]);

lista = crear(["A", "B", "C"]);
console.log("Buscar B:", lista.buscar(function (d) { return d === "B"; }));
console.log("Buscar Z:", lista.buscar(function (d) { return d === "Z"; }));