const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  aplicar(accion) {
    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      const historial = this.registro.historiales.get(accion.mascota);
      historial.eliminar(function (d) {
        return d === accion.atencion;
      });
    }
  }

  revertir(accion) {
    const historial = this.registro.historiales.get(accion.mascota);
    if (accion.tipo === "agregar") {
      historial.eliminar(function (d) {
        return d === accion.atencion;
      });
    } else if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe(function (d) {
        return d === accion.anterior;
      }, accion.atencion);
    }
  }

  agregar(mascota, atencion) {
    const accion = { tipo: "agregar", mascota: mascota, atencion: atencion };
    this.aplicar(accion);
    this.pilaDeshacer.apilar(accion);
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.historiales.get(mascota);
    if (historial === undefined) {
      return null;
    }
    const atencion = historial.buscar(condicion);
    if (atencion === null) {
      return null;
    }
    const arreglo = historial.aArreglo();
    const posicion = arreglo.indexOf(atencion);
    let anterior = null;
    if (posicion > 0) {
      anterior = arreglo[posicion - 1];
    }
    const accion = { tipo: "eliminar", mascota: mascota, atencion: atencion, anterior: anterior };
    this.aplicar(accion);
    this.pilaDeshacer.apilar(accion);
    this.pilaRehacer = new Pila();
    return atencion;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaDeshacer.desapilar();
    this.revertir(accion);
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaRehacer.desapilar();
    this.aplicar(accion);
    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;