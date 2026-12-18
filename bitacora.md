# Bitacora

## Diagrama

cabeza
* Vacunacion 02/02 | siguiente = Control de peso 15/03 | siguiente - Limpieza dental 20/05 | siguiente - null

## Enlace perdido

Puse null en el siguiente del primer nodo

 Vacunacion 02/02 | siguiente - null
 Control de peso 15/03 | siguiente -  Limpieza dental 20/05 | siguiente - null

## Que paso

El recorrido solo muestra la vacunacion
El while llega al primer nodo y su siguiente es null entonces el ciclo termina
Los otros dos nodos siguen existiendo pero nadie apunta a ellos y ya no se pueden alcanzar desde cabeza
Es lo mismo que dijo la directora si sacan una hoja de la carpeta ya no sabemos que paso despues


# Ejercicio 2 Lista enlazada

## Dibujos antes de programar

### Agregar al final

Lista vacia
antes: cabeza null cola null
despues: cabeza --> [A] <-- cola
Cambian cabeza y cola

Lista con un nodo
antes: cabeza --> [A] <-- cola
despues: cabeza --> [A] --> [B] <-- cola
Cambian el siguiente de A y la cola

Lista con varios nodos
antes: cabeza --> [A] --> [B] --> [C] <-- cola
despues: cabeza --> [A] --> [B] --> [C] --> [D] <-- cola
Cambian el siguiente de C y la cola

### Agregar al inicio

Lista vacia
antes: cabeza null cola null
despues: cabeza --> [A] <-- cola
Cambian cabeza y cola

Lista con un nodo
antes: cabeza --> [A] <-- cola
despues: cabeza --> [B] --> [A] <-- cola
Cambian el siguiente del nuevo y la cabeza

Lista con varios nodos
antes: cabeza --> [A] --> [B] --> [C] <-- cola
despues: cabeza --> [D] --> [A] --> [B] --> [C] <-- cola
Cambian el siguiente del nuevo y la cabeza

## Complejidad

agregarAlFinal O(1) porque usa la cola y no recorre
agregarAlInicio O(1) porque usa la cabeza y no recorre
recorrer O(n) porque pasa por todos los nodos
aArreglo O(n) porque usa recorrer
estaVacia O(1) solo mira la cabeza
obtenerTamanio O(1) solo devuelve el tamanio


# Ejercicio 3 Corregir el historial

## Dibujos de eliminar

### Eliminar la cabeza

antes: cabeza --> [A] --> [B] --> [C] <-- cola
despues: cabeza --> [B] --> [C] <-- cola
Cambia la cabeza que ahora es el siguiente de A

### Eliminar un nodo intermedio

antes: cabeza --> [A] --> [B] --> [C] <-- cola
despues: cabeza --> [A] --> [C] <-- cola
El siguiente de A ahora apunta a C

### Eliminar la cola

antes: cabeza --> [A] --> [B] --> [C] <-- cola
despues: cabeza --> [A] --> [B] <-- cola
B se vuelve la cola y su siguiente es null

## Complejidad

buscar O(n) porque en el peor caso recorre toda la lista
insertarDespuesDe O(n) porque busca el nodo y luego inserta en O(1)
eliminar O(n) porque busca el nodo con anterior y actual
eliminar la cabeza es O(1) pero en el peor caso eliminar es O(n)

## Por que eliminar la cola requiere recorrer

En una lista simplemente enlazada cada nodo solo conoce al siguiente
La cola no sabe quien esta antes que ella
Para dejar al penultimo como nueva cola hay que recorrer desde la cabeza hasta encontrarlo
Por eso eliminar la cola es O(n) aunque tengamos la referencia a la cola


# Ejercicio 4 Patitas v0.1

## Tabla comparativa lista enlazada vs arreglo

| Operacion | Lista enlazada | Arreglo |
|
| Agregar al final | O(1) con cola | O(1) |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atencion k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |

## Explicacion corta

La lista agrega al inicio y elimina la primera en O(1) porque solo cambia la cabeza
El arreglo debe mover todos los elementos cuando se toca el inicio
El arreglo accede a la posicion k en O(1) porque usa indices
La lista debe recorrer k nodos para llegar a la atencion k
Buscar es O(n) en las dos porque en el peor caso revisa todo

# Ejercicio 5 La sala de espera

## Dibujo de la cola

Despues de encolar a Lola Toby y Mia
frente --> [Lola] --> [Toby] --> [Mia] <-- final
Despues de desencolar una vez sale Lola
frente --> [Toby] --> [Mia] <-- final

## Complejidad

| Operacion | Cola con nodos | Arreglo |
|
| Encolar | O(1) | O(1) con push |
| Desencolar | O(1) | O(n) con shift |
| Ver frente | O(1) | O(1) |
| Esta vacia | O(1) | O(1) |
| Tamanio | O(1) | O(1) |

## Medicion con 100000 turnos

| Operacion | Cola con nodos | Arreglo |

| Encolar | 16.373 ms | 15.731 ms (push) |
| Desencolar | 1.48 ms | 5.646 s (shift) |

## Explicacion de la diferencia

Encolar tardo casi lo mismo en las dos porque ambas agregan al final sin mover nada
Desencolar con nodos tardo 1.48 ms y el shift del arreglo tardo 5.646 s
El arreglo es miles de veces mas lento al desencolar
La cola solo mueve la referencia frente al siguiente nodo y eso es O(1)
El shift mueve todos los elementos una posicion y eso es O(n) y se repite 100000 veces


# Ejercicio 6 Urgencias primero

## Calculo manual

| Orden | Mascota | Tipo | Llegada | Atencion | Espera |
|
| 1 | Toby | General | 8:00 | 8:00 | 0 |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 |
| 5 | Max | General | 8:05 | 9:20 | 75 |
| 6 | Simon | General | 8:20 | 9:40 | 80 |
| 7 | Nala | General | 8:40 | 10:00 | 80 |

Espera promedio urgencias 8.33 min
Espera promedio generales 58.75 min

## Comparacion con el programa

El resultado del programa coincide con el calculo manual


# Ejercicio 7 Deshacer y rehacer

## Decision de la pila

Construi la pila con nodos porque ya tenia la clase Nodo y apilar y desapilar solo cambian el tope
Con un arreglo push y pop tambien serian O(1)

## Complejidad de la pila

| Operacion | Complejidad |
|
| apilar | O(1) |
| desapilar | O(1) |
| verTope | O(1) |
| estaVacia | O(1) |
| tamanio | O(1) |

## Traza de las dos pilas

El tope esta a la izquierda

| Paso | Historial | Pila deshacer | Pila rehacer |
|
| 1 agregar A | A | agregar A | vacia |
| 2 agregar B | A B | agregar B / agregar A | vacia |
| 3 eliminar A | B | eliminar A / agregar B / agregar A | vacia |
| 4 deshacer | A B | agregar B / agregar A | eliminar A |
| 5 deshacer | A | agregar A | agregar B / eliminar A |
| 6 rehacer | A B | agregar B / agregar A | eliminar A |
| 7 agregar C | A B C | agregar C / agregar B / agregar A | vacia |
| 8 rehacer | A B C | agregar C / agregar B / agregar A | vacia |

## Resultado

En el paso 7 la accion nueva vacio la pila de rehacer
Por eso el rehacer del paso 8 no hizo nada


# Ejercicio 8 Patitas v0.2

## Tabla de estructuras

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|
| Nodo | Secuencial | Guarda una atencion y apunta al siguiente | Crear O(1) |
| ListaEnlazada | Secuencial | Historial de cada mascota | Agregar al inicio O(1) agregar al final O(1) buscar O(n) eliminar O(n) |
| Cola | FIFO | Sala de espera de urgencias y generales | Encolar O(1) desencolar O(1) |
| Pila | LIFO | Acciones para deshacer y rehacer | Apilar O(1) desapilar O(1) |
| RegistroClinico | Indice con Map de listas | Un historial por mascota | Registrar atencion O(1) |
| Recepcion | FIFO con prioridad | Atiende urgencias antes que generales | Registrar llegada O(1) llamar siguiente O(1) |
| Editor | LIFO con dos pilas | Deshacer y rehacer sobre el registro | Agregar O(1) eliminar O(n) deshacer O(n) rehacer O(n) |

## Nota

Las pilas del Editor son O(1) pero deshacer y rehacer llaman a eliminar o insertarDespuesDe de la lista y esas buscan el nodo por eso son O(n)


# Ejercicio 9 El catalogo de servicios anidado

## Diseno de las funciones

| Funcion | Caso base | Reduccion | Combinacion |
|
| contarServicios | Categoria sin subcategorias solo cuenta sus servicios | Llamar con cada subcategoria | Sumar los servicios propios mas lo que devuelve cada subcategoria |
| listarCatalogo | Categoria sin subcategorias imprime su nombre y sus servicios y termina | Llamar con cada subcategoria y nivel mas 1 | No devuelve nada solo imprime en orden con sangria |
| profundidad | Categoria sin subcategorias devuelve 1 | Llamar con cada subcategoria | 1 mas la profundidad mayor de sus subcategorias |

## Resultados

| Catalogo | Servicios | Profundidad |
|
| Original | 9 | 3 |
| Con Oftalmologia | 10 | 4 |

Las funciones no se modificaron al agregar la subcategoria

## Traza de la pila de llamadas de contarServicios sobre Cirugias

Cirugias tiene 0 servicios y dos subcategorias

1 Se llama contarServicios(Cirugias) total empieza en 0
2 Se llama contarServicios(Esterilizacion) la pila tiene Cirugias y Esterilizacion
3 Esterilizacion no tiene subcategorias entonces devuelve 2 y sale de la pila
4 Cirugias suma 0 mas 2 y total vale 2
5 Se llama contarServicios(Limpieza dental) la pila tiene Cirugias y Limpieza dental
6 Limpieza dental no tiene subcategorias entonces devuelve 1 y sale de la pila
7 Cirugias suma 2 mas 1 y total vale 3
8 contarServicios(Cirugias) devuelve 3 y la pila queda vacia

Pila en su punto mas alto

tope --> contarServicios(Esterilizacion)
         contarServicios(Cirugias)


# Ejercicio 10 Buscar en profundidad

## Error del descuento repetido

El error mas comun es aplicar el 10 por ciento en cada llamada recursiva en vez de una sola vez al final

Paquete de Cirugias

Servicios
Esterilizacion 630000 (280000 mas 350000)
Limpieza dental 150000
Total correcto 780000

Forma correcta
Se suma todo y se descuenta al final
780000 menos 78000 da 702000

Forma incorrecta
Esterilizacion 630000 menos 63000 da 567000
Limpieza dental 150000 menos 15000 da 135000
Cirugias suma 567000 mas 135000 y da 702000
Cirugias descuenta otra vez 702000 menos 70200 y da 631800

Resultado
Correcto 702000
Con el error 631800
Diferencia 70200

## Por que es incorrecto

El descuento es del 10 por ciento sobre el total una sola vez
En la forma incorrecta cada servicio queda con descuento y luego el resultado vuelve a tener descuento
Por eso se cobra menos de lo debido
La solucion es separar la suma recursiva en sumarPrecios y aplicar el descuento solo en precioPaquete


# Ejercicio 11 El historial de forma recursiva

## Por que la pila de llamadas imprime al reves

imprimirAlReves se llama a si misma con el siguiente nodo antes de imprimir
Cada llamada queda esperando en la pila hasta que la siguiente termine
Al llegar al nodo null empiezan a terminar de la ultima a la primera
Cada una imprime su atencion al terminar
Por eso salen de la mas reciente a la mas antigua
La pila de llamadas hace el trabajo de guardar el orden sin usar arreglos ni pilas propias

## Comparacion de resultados

Con los historiales de Lola Toby y Mia las versiones recursivas dieron el mismo tamanio el mismo costo total y la misma busqueda que las iterativas

## Prueba con 100000 atenciones

Se creo una lista con 100000 atenciones
El tamanio iterativo dio 100000 sin problemas
El tamanio recursivo dio el error RangeError Maximum call stack size exceeded
Causa
Cada nodo agrega una llamada nueva a la pila y ninguna termina hasta llegar al final
Con 100000 nodos hay 100000 llamadas esperando a la vez
La pila de llamadas tiene un limite de unas diez mil llamadas y se desborda
Por eso la memoria de la recursion es O(n) y la de la iteracion es O(1)

## Tabla de tiempo y memoria

| Operacion | Iterativa tiempo | Iterativa memoria | Recursiva tiempo | Recursiva memoria |
|
| Tamanio | O(n) recorriendo o O(1) con el contador | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) en el peor caso |
| Imprimir al reves | O(n) pero necesita un arreglo o una pila | O(n) | O(n) | O(n) por la pila de llamadas |

## Decision final

| Operacion | Version oficial | Justificacion |
|
| Tamanio | Iterativa con el contador obtenerTamanio | Es O(1) y no se desborda |
| Costo total | Iterativa | Usa memoria O(1) y funciona con historiales muy largos |
| Buscar | Iterativa | Misma razon y no corre riesgo de desbordar la pila |
| Imprimir al reves | Recursiva | Es la mas simple y no necesita estructuras extra y los historiales de una mascota son cortos |


# Ejercicio 12 Patitas v1.0

## Resumen de los 12 MiniRetos

| MiniReto | Que construi | Estructura elegida | Por que |

| 1 La consulta cero | Clase Nodo y recorrido enlazado a mano | Nodo | Es la pieza base de las demas estructuras |
| 2 El historial clinico como lista | ListaEnlazada con cabeza y cola | Lista enlazada | Agrega al inicio y al final en O(1) |
| 3 Corregir el historial | buscar insertarDespuesDe y eliminar | Lista enlazada | Inserta y elimina cambiando referencias sin mover datos |
| 4 Patitas v0.1 | RegistroClinico y reporte | Map de listas | Encuentra el historial de cada mascota por nombre |
| 5 La sala de espera | Cola con frente y final | Cola FIFO | Desencolar es O(1) y el shift del arreglo era miles de veces mas lento |
| 6 Urgencias primero | Recepcion con dos colas y simulacion | Dos colas | Cada tipo respeta su orden de llegada y las urgencias pasan primero |
| 7 Deshacer y rehacer | Pila y Editor | Dos pilas LIFO | Lo ultimo que se hizo es lo primero que se deshace |
| 8 Patitas v0.2 | Simulacion integrada con el Editor | Cola pila y lista juntas | Cada estructura resuelve una parte del problema |
| 9 El catalogo anidado | contarServicios listarCatalogo y profundidad | Objetos anidados con recursion | El catalogo tiene niveles distintos y la recursion lo recorre sin importar la profundidad |
| 10 Buscar en profundidad | Busqueda rutas paquete y rango | Recursion con retorno temprano | Busca y construye rutas y el descuento se aplica una sola vez al final |
| 11 El historial recursivo | Metodos recursivos de la lista | Iterativa casi siempre | La recursion gasta memoria O(n) y se desborda con 100000 nodos |
| 12 Patitas v1.0 | Demo pruebas y documentacion | Todas juntas | Cada estructura se uso donde mejor resuelve el problema |

## Cierre

El motor queda organizado en src/estructuras y src/dominio
node demo.js muestra las cinco secciones
node pruebas/todo.js muestra OK en todas las pruebas