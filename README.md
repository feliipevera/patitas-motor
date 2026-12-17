# patitas-motor

Motor de historiales clinicos para la clinica veterinaria Patitas
Guarda las atenciones de cada mascota en una lista enlazada

## Como ejecutarlo

Instalar Node.js y luego correr

node src/reporte.js

Para las pruebas

node pruebas/nodos.js
node pruebas/lista.js
node pruebas/casos.js

## Estructuras

- Nodo guarda una atencion y apunta al siguiente
- ListaEnlazada tiene cabeza cola y tamanio con agregar buscar insertar y eliminar
- RegistroClinico guarda una ListaEnlazada por mascota usando un Map

## Archivos

- src/Nodo.js
- src/ListaEnlazada.js
- src/RegistroClinico.js
- src/reporte.js
- pruebas/
- bitacora.md
- src/Cola.js
- pruebas/cola.js
- pruebas/tiempos.js
- src/Recepcion.js
- src/simulacion.js
- src/Pila.js
- src/Editor.js
- pruebas/editor.js