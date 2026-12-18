const Editor = require("../src/dominio/Editor");

const editor = new Editor();
const A = { motivo: "A" };
const B = { motivo: "B" };
const C = { motivo: "C" };

function mostrarPila(pila) {
  const textos = [];
  let actual = pila.tope;
  while (actual !== null) {
    textos.push(actual.dato.tipo + " " + actual.dato.atencion.motivo);
    actual = actual.siguiente;
  }
  if (textos.length === 0) {
    return "vacia";
  }
  return textos.join(" / ");
}

function revisar(nombre, esperado) {
  const historial = editor.registro.historiales.get("Lola");
  let motivos = [];
  if (historial !== undefined) {
    motivos = historial.aArreglo().map(function (a) {
      return a.motivo;
    });
  }
  const ok = motivos.join(" ") === esperado;
  console.log(nombre + ": " + (ok ? "OK" : "ERROR"));
  console.log("  historial: " + (motivos.length === 0 ? "vacio" : motivos.join(" ")));
  console.log("  deshacer: " + mostrarPila(editor.pilaDeshacer));
  console.log("  rehacer: " + mostrarPila(editor.pilaRehacer));
}

editor.agregar("Lola", A);
revisar("1 agregar A", "A");

editor.agregar("Lola", B);
revisar("2 agregar B", "A B");

editor.eliminar("Lola", function (d) { return d === A; });
revisar("3 eliminar A", "B");

editor.deshacer();
revisar("4 deshacer", "A B");

editor.deshacer();
revisar("5 deshacer", "A");

editor.rehacer();
revisar("6 rehacer", "A B");

editor.agregar("Lola", C);
revisar("7 agregar C", "A B C");

editor.rehacer();
revisar("8 rehacer", "A B C");

const vacio = new Editor();
console.log("Deshacer vacio:", vacio.deshacer());
console.log("Rehacer vacio:", vacio.rehacer());