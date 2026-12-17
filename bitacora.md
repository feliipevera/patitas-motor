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
despues: cabeza - A - cola
Cambian cabeza y cola

Lista con un nodo
antes: cabeza - A - cola
despues: cabeza -A- B - cola
Cambian el siguiente de A y la cola

Lista con varios nodos
antes: cabeza -A- B - C - cola
despues: cabeza -A- B - C - D - cola
Cambian el siguiente de C y la cola

### Agregar al inicio

Lista vacia
antes: cabeza null cola null
despues: cabeza - [A] - cola
Cambian cabeza y cola

Lista con un nodo
antes: cabeza - [A] - cola
despues: cabeza - [B] - [A] - cola
Cambian el siguiente del nuevo y la cabeza

Lista con varios nodos
antes: cabeza - [A] - [B] - [C] - cola
despues: cabeza - [D] - [A] - [B] - [C] - cola
Cambian el siguiente del nuevo y la cabeza

## Complejidad

agregarAlFinal O(1) porque usa la cola y no recorre
agregarAlInicio O(1) porque usa la cabeza y no recorre
recorrer O(n) porque pasa por todos los nodos
aArreglo O(n) porque usa recorrer
estaVacia O(1) solo mira la cabeza
obtenerTamanio O(1) solo devuelve el tamanio