const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const { catalogo, contarServicios, buscarServicio } = require("../src/dominio/catalogo");

function probar(nombre, resultado) {
  console.log(nombre + ": " + (resultado ? "OK" : "FALLA"));
}

const nodo = new Nodo(5);
probar("Nodo normal guarda el dato", nodo.dato === 5);
probar("Nodo borde siguiente inicia en null", nodo.siguiente === null);

const lista = new ListaEnlazada();
lista.agregarAlFinal(1);
lista.agregarAlFinal(2);
lista.agregarAlInicio(0);
probar("Lista normal orden correcto", JSON.stringify(lista.aArreglo()) === "[0,1,2]");
const listaVacia = new ListaEnlazada();
const eliminado = listaVacia.eliminar(function (d) { return true; });
probar("Lista borde eliminar en vacia", eliminado === null && listaVacia.estaVacia());

const cola = new Cola();
cola.encolar(1);
cola.encolar(2);
probar("Cola normal sale primero el 1", cola.desencolar() === 1);
const colaVacia = new Cola();
probar("Cola borde desencolar vacia", colaVacia.desencolar() === null);

const pila = new Pila();
pila.apilar(1);
pila.apilar(2);
probar("Pila normal sale primero el 2", pila.desapilar() === 2);
const pilaVacia = new Pila();
probar("Pila borde desapilar vacia", pilaVacia.desapilar() === null);

const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { costo: 1 });
probar("Registro normal crea el historial", registro.historiales.get("Lola").obtenerTamanio() === 1);
probar("Registro borde mascota inexistente", registro.historiales.get("Nadie") === undefined);

const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "A", tipo: "General" });
recepcion.registrarLlegada({ mascota: "B", tipo: "Urgencia" });
probar("Recepcion normal urgencia primero", recepcion.llamarSiguiente().mascota === "B");
const recepcionVacia = new Recepcion();
probar("Recepcion borde sala vacia", recepcionVacia.llamarSiguiente() === null);

const editor = new Editor();
editor.agregar("Lola", { motivo: "A" });
editor.deshacer();
probar("Editor normal deshacer", editor.registro.historiales.get("Lola").obtenerTamanio() === 0);
const editorVacio = new Editor();
probar("Editor borde deshacer y rehacer vacios", editorVacio.deshacer() === false && editorVacio.rehacer() === false);

probar("Catalogo normal cuenta 9 servicios", contarServicios(catalogo) === 9);
probar("Catalogo borde servicio inexistente", buscarServicio(catalogo, "Peluquería") === null);