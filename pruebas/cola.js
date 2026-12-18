const Cola = require("../src/estructuras/Cola");

const cola = new Cola();

console.log("Desencolar vacia:", cola.desencolar());
console.log("Frente:", cola.frente, "Final:", cola.final);

cola.encolar({ mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacunación" });
cola.encolar({ mascota: "Toby", tutor: "Carlos", horaLlegada: "08:10", motivo: "Cojera" });
cola.encolar({ mascota: "Mía", tutor: "Laura", horaLlegada: "08:15", motivo: "Control" });
cola.encolar({ mascota: "Max", tutor: "Pedro", horaLlegada: "08:30", motivo: "Vómito" });
cola.encolar({ mascota: "Luna", tutor: "Sofía", horaLlegada: "08:45", motivo: "Limpieza" });

console.log("Esperando:", cola.tamanio());
console.log("Sigue:", cola.verFrente().mascota);
console.log("Tamanio despues de ver:", cola.tamanio());

while (!cola.estaVacia()) {
  const turno = cola.desencolar();
  console.log(turno.horaLlegada + " - " + turno.mascota + " - " + turno.tutor + " - " + turno.motivo);
}

console.log("Esta vacia:", cola.estaVacia());
console.log("Frente:", cola.frente, "Final:", cola.final);
console.log("Desencolar vacia:", cola.desencolar());