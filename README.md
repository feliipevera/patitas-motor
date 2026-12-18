# patitas-motor

Motor de historiales clinicos y sala de espera para la clinica veterinaria Patitas
Version v0.2

## Funcionalidades

- Historial de cada mascota en una lista enlazada
- Sala de espera con dos colas urgencias y generales
- Las urgencias se atienden primero
- Deshacer y rehacer con dos pilas
- Simulacion de la manana con reporte de esperas y promedios

## Como ejecutarlo

Instalar Node.js y luego correr la simulacion

node src/simulacion.js

Otros archivos

node src/reporte.js
node src/catalogo.js

Para las pruebas

node pruebas/nodos.js
node pruebas/lista.js
node pruebas/casos.js
node pruebas/cola.js
node pruebas/tiempos.js
node pruebas/editor.js

## Estructuras

- Nodo guarda un dato y apunta al siguiente
- ListaEnlazada tiene cabeza cola y tamanio
- Cola FIFO con frente y final
- Pila LIFO con tope
- RegistroClinico guarda una ListaEnlazada por mascota con un Map
- Recepcion usa dos colas con prioridad
- Editor usa dos pilas para deshacer y rehacer

## Archivos

- src/Nodo.js
- src/ListaEnlazada.js
- src/RegistroClinico.js
- src/Cola.js
- src/Pila.js
- src/Recepcion.js
- src/Editor.js
- src/reporte.js
- src/simulacion.js
- pruebas/
- bitacora.md
- src/catalogo.js
- pruebas/busqueda.js
- pruebas/recursivo.js