const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function revisar(nombre, lista, esperado) {
  const arreglo = lista.aArreglo();
  const ok =
    JSON.stringify(arreglo) === JSON.stringify(esperado) &&
    lista.tamanio === esperado.length &&
    (esperado.length === 0
      ? lista.cabeza === null && lista.cola === null
      : lista.cabeza.dato === esperado[0] &&
        lista.cola.dato === esperado[esperado.length - 1]);
  console.log(nombre + ": " + (ok ? "OK" : "ERROR") + " " + JSON.stringify(arreglo));
}

let lista = new ListaEnlazada();
lista.agregarAlFinal("A");
revisar("1 Final en lista vacia", lista, ["A"]);
console.log("cabeza y cola son el mismo nodo:", lista.cabeza === lista.cola);

lista = new ListaEnlazada();
lista.agregarAlInicio("A");
revisar("2 Inicio en lista vacia", lista, ["A"]);

lista = new ListaEnlazada();
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
revisar("3 Final con un nodo", lista, ["A", "B"]);

lista = new ListaEnlazada();
lista.agregarAlFinal("A");
lista.agregarAlInicio("B");
revisar("4 Inicio con un nodo", lista, ["B", "A"]);

lista = new ListaEnlazada();
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlFinal("C");
lista.agregarAlFinal("D");
revisar("5 Final con varios nodos", lista, ["A", "B", "C", "D"]);

lista = new ListaEnlazada();
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlFinal("C");
lista.agregarAlInicio("D");
revisar("6 Inicio con varios nodos", lista, ["D", "A", "B", "C"]);

console.log("Vacia:", new ListaEnlazada().estaVacia());
console.log("Tamanio:", lista.obtenerTamanio());