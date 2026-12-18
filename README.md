# patitas-motor

Motor de historiales clinicos y sala de espera para la clinica veterinaria Patitas
Version v1.0

## Descripcion

Guarda el historial de cada mascota en una lista enlazada
Organiza la sala de espera con colas y atiende primero las urgencias
Permite deshacer y rehacer registros con pilas
Maneja el catalogo de servicios de forma recursiva

## Como ejecutar la demostracion

Instalar Node.js y luego en la carpeta del proyecto correr

node demo.js

Muestra cinco secciones catalogo simulacion de la manana correccion con deshacer y rehacer historiales finales y busqueda de un servicio con su paquete

## Como ejecutar las pruebas

node pruebas/todo.js

Cada prueba muestra OK o FALLA

## Estructuras y su uso en Patitas

- Nodo guarda un dato y apunta al siguiente
- ListaEnlazada guarda el historial de cada mascota
- Cola FIFO para la sala de espera
- Pila LIFO para deshacer y rehacer
- RegistroClinico guarda una ListaEnlazada por mascota con un Map
- Recepcion usa dos colas y atiende primero las urgencias
- Editor usa dos pilas para deshacer y rehacer sobre el registro
- Catalogo usa objetos anidados y funciones recursivas

## Carpetas

- src/estructuras Nodo ListaEnlazada Cola Pila
- src/dominio RegistroClinico Recepcion Editor catalogo
- src reporte.js y simulacion.js
- pruebas pruebas de cada reto y todo.js
- demo.js demostracion final
- bitacora.md diagramas trazas y resumen

## Complejidades

| Estructura | Operacion | Complejidad |
|---|---|---|
| ListaEnlazada | agregarAlInicio | O(1) |
| ListaEnlazada | agregarAlFinal | O(1) |
| ListaEnlazada | buscar | O(n) |
| ListaEnlazada | insertarDespuesDe | O(n) |
| ListaEnlazada | eliminar | O(n) |
| ListaEnlazada | recorrer | O(n) |
| ListaEnlazada | obtenerTamanio | O(1) |
| Cola | encolar | O(1) |
| Cola | desencolar | O(1) |
| Cola | verFrente | O(1) |
| Pila | apilar | O(1) |
| Pila | desapilar | O(1) |
| Pila | verTope | O(1) |
| RegistroClinico | registrarAtencion | O(1) |
| Recepcion | registrarLlegada | O(1) |
| Recepcion | llamarSiguiente | O(1) |
| Editor | agregar | O(1) |
| Editor | eliminar | O(n) |
| Editor | deshacer | O(n) |
| Editor | rehacer | O(n) |
| Catalogo | contarServicios | O(n) |
| Catalogo | buscarServicio | O(n) |
| Catalogo | precioPaquete | O(n) |

En el catalogo n es la cantidad de categorias y servicios