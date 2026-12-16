----------Diccionario de Datos
#Propiedad	 Tipo de dato	  Significado
#id	         Number	          Identificador único de cada venta.
#fecha	     String	          Fecha en la que se realizó la venta.
#cliente	 String	          Código que identificará al cliente.
#producto	 String	          Nombre del producto vendido.
#ciudad	     String	          Ciudad donde se realizó la venta.
#cantidad	 Number	          Número de unidades vendidas.
#precio	     Number	          Precio unitario del producto.

#-----Casos bordes detectados-----
#--1--En el registro número 5 aparece la ciudad escrita como "medellín", en lugar de Medellín.
#-Problema: Esta diferencia puede ocasionar que el sistema interprete la misma ciudad como dos lugares diferentes al agrupar las ventas.
#-Decisión: Normalizar los nombres de las ciudades utilizando mayúsculas y minúsculas de manera uniforme. Se utilizará "Medellín" como formato estándar.

#--2--En el registro número 8 aparece una cantidad de 0 unidades vendidas.
#-Problema: Una venta con cantidad cero puede ser un error de registro o representar una operación que no se completó.
#-Decisión: Conservar el registro original, pero marcarlo para revisión. No se incluirá en los cálculos de unidades vendidas hasta confirmar si corresponde a una venta válida.

#--3--En la muestra aparecen los códigos de los clientes, como: C01, C02, C03, C04, C05, C06, C07 y C08.
#-Problema: No se cuenta con información adicional para verificar si los códigos representan clientes únicos o si existen registros duplicados.
#-Decisión: Conservar los códigos originales y utilizarlos como identificadores de clientes. No se eliminarán registros solamente porque un cliente aparezca varias veces, ya que puede hacer múltiples compras.

#--4--El cliente C01 aparece en varias ventas y compra el mismo producto en diferentes fechas.
#-Problema: Si se eliminan registros únicamente porque tienen el mismo cliente y producto, se podrían perder ventas legítimas.
#-Decisión: Conservar todos los registros, ya que cada uno tiene un identificador de venta diferente. Antes de eliminar duplicados se deberá verificar el identificador y la información completa de cada operación.


PRUEBAS DE LAS FUNCIONES

Se probaron las funciones utilizando tres tipos de entradas:
- El arreglo completo.
- Un arreglo con una sola venta.
- Un arreglo vacío.

RESULTADOS DE LOS CASOS BORDE:

1. valorVenta: recibe una venta individual, por lo tanto no se prueba con un arreglo vacío.
2. totalVendido: devuelve 0 cuando no existen ventas.
3. totalUnidades: devuelve 0 cuando no existen ventas.
4. ventaMayorValor: devuelve null porque no existe una venta mayor.
5. promedioPorVenta: devuelve 0 porque no hay ventas válidas para calcular el promedio.
6. ventasDeCiudad: devuelve 0 porque no existen ventas de esa ciudad.

Los resultados obtenidos en las pruebas coinciden con los resultados esperados.

-TABLAS DE TRAZA MANUAL
Traza 1: totalVendido()

| Paso | Venta | Operación | Total |
| Inicio | - | Inicializar en 0 | 0 |
| 1 | A | 2 * 5000 | 10000 |
| 2 | B | 3 * 8000 | 34000 |
| 3 | C | 1 * 6000 | 40000 |

Resultado final: 40000.

Traza 2: promedioPorVenta()
| Paso | Venta | Acumulador | Contador |
| Inicio | - | 0 | 0 |
| 1 | A | 10000 | 1 |
| 2 | B | 34000 | 2 |
| 3 | C | 40000 | 3 |

Operación final: 40000 / 3 = 13333.33
Resultado final: 13333.33.

COMPROBACIÓN:
Los resultados de las trazas manuales coinciden
con los resultados obtenidos al ejecutar el programa.

-----RETO 3----------------------
1. totalVendidoM(ventas)
- ¿Qué recorro? Todas las ventas.
- ¿Qué filtro? Ventas con cantidad mayor que 0.
- ¿Qué transformo? Cada venta en su valor monetario usando map.
- ¿Qué acumulo? El dinero de todas las ventas usando reduce.
- ¿Cómo agrupo? No agrupa, calcula un total general.

2. unidadesVendidasM(ventas)
- ¿Qué recorro? Todas las ventas.
- ¿Qué filtro? Ventas con cantidad mayor que 0.
- ¿Qué transformo? Cada venta en su cantidad.
- ¿Qué acumulo? Las unidades vendidas.
- ¿Cómo agrupo? No agrupa, calcula el total de unidades.

3. ventasPorCiudadM(ventas, ciudad)
- ¿Qué recorro? Todas las ventas.
- ¿Qué filtro? Ventas válidas que pertenezcan a la ciudad indicada.
- ¿Qué transformo? Cada venta en su valor monetario.
- ¿Qué acumulo? El dinero vendido en esa ciudad.
- ¿Cómo agrupo? Compara los nombres de las ciudades normalizados.

4. totalPorCiudad(ventas)
- ¿Qué recorro? Todas las ventas.
- ¿Qué filtro? Ventas con cantidad mayor que 0.
- ¿Qué transformo? El nombre de la ciudad a un formato uniforme.
- ¿Qué acumulo? El dinero vendido por ciudad.
- ¿Cómo agrupo? Utilizo un objeto como diccionario para guardar el total de cada ciudad.

5. unidadesPorProducto(ventas)
- ¿Qué recorro? Todas las ventas.
- ¿Qué filtro? Ventas con cantidad mayor que 0.
- ¿Qué transformo? Identifico el nombre de cada producto.
- ¿Qué acumulo? Las unidades vendidas de cada producto.
- ¿Cómo agrupo? Utilizo el nombre del producto como clave de un objeto.

6. topProductosPorValor(ventas, k)
- ¿Qué recorro? Todas las ventas.
- ¿Qué filtro? Ventas con cantidad mayor que 0.
- ¿Qué transformo? Calculo el valor monetario de cada venta.
- ¿Qué acumulo? El dinero generado por cada producto.
- ¿Cómo agrupo? Utilizo un objeto como diccionario.
- Ordeno los productos de mayor a menor utilizando sort.
- Utilizo slice para seleccionar los primeros k productos.
- Utilizo el operador de propagación para copiar el arreglo antes de ordenarlo.

COMPROBACIÓN:
Se compararon las funciones con ciclos y las funciones con métodos de arreglos utilizando los mismos datos.
Los resultados deben coincidir y mostrar OK.
También se comprobó que el arreglo original de ventas, conserva su orden después de ejecutar las funciones.


---Reto 4----
---Depuración 1: Bogotá aparecía dos veces
Que pasa?: Bogotá aparecía como dos ciudades diferentes en el reporte.
Entrada que lo produce: Ventas con los nombres "Bogotá" y "bogotá ".
Hipótesis: El programa estaba agrupando las ciudades sin eliminar espacios ni unificar mayúsculas y minúsculas.
Prueba realizada: Se creó un arreglo con dos ventas, una con ciudad "Bogotá" y otra con ciudad "bogotá ". Se ejecutó totalPorCiudad().
Causa: Se utilizaba el texto original de la ciudad como clave del objeto, por lo que se creaban grupos diferentes.
Corrección: Se utilizó trim() para quitar espacios y toLowerCase() para unificar las letras. Después se convirtió la primera letra a mayúscula.

Resultado: Las dos ventas quedaron agrupadas en una sola ciudad: Bogotá, con un total de $30.000.


--SEMANA 2: DÍA 2----

# RETO 5 y 6 - GENERACIÓN DE DATOS Y MEDICIÓN DE OPERACIONES

## 1. Generación de datos

Se creó el archivo generador.js con la función generarVentas(n).

Esta función permite generar una cantidad determinada de ventas utilizando valores aleatorios.

Se utilizaron listas fijas de productos, ciudades y precios.

También se generan aleatoriamente:
- El identificador de cada venta.
- El cliente.
- El producto.
- La ciudad.
- La cantidad de unidades vendidas.

Cada venta conserva la misma estructura del archivo datos.js.

La cantidad de clientes diferentes depende del tamaño del arreglo, utilizando aproximadamente un cliente por cada tres ventas.

Las cantidades generadas están entre 1 y 5, por lo que todas las ventas son válidas.

## 2. Predicciones antes de medir

Antes de ejecutar las funciones, se realizaron las siguientes predicciones:

1. totalVendidoInstrumentado:
Se espera que las operaciones aumenten aproximadamente 10 veces cuando la cantidad de ventas aumenta 10 veces, porque recorre todos los elementos del arreglo.

2. ventaMayorInstrumentada:
Se espera un crecimiento aproximadamente 10 veces mayor, porque necesita revisar cada venta y compararla con la venta mayor encontrada.

3. totalPorCiudadInstrumentado:
Se espera que las operaciones aumenten aproximadamente 10 veces, porque recorre todas las ventas y verifica a qué ciudad pertenece cada una.

4. primeraVenta:
Se espera que el número de operaciones permanezca constante, porque solamente accede a la primera posición del arreglo.

## 3. Resultados de las mediciones

Se realizaron pruebas con cuatro tamaños diferentes:

- 100 ventas.
- 1.000 ventas.
- 10.000 ventas.
- 100.000 ventas.

Los resultados se obtuvieron ejecutando el archivo medir.js.

==============================================
       CAFÉ ORIGEN - MEDICIÓN DE OPERACIONES
==============================================
┌─────────┬────────────────────┬───────────────┬─────────────┬──────────────────┬───────────────┐
│ (index) │ Cantidad de ventas │ Total vendido │ Venta mayor │ Total por ciudad │ Primera venta │
├─────────┼────────────────────┼───────────────┼─────────────┼──────────────────┼───────────────┤
│ 0       │ 100                │ 200           │ 304         │ 300              │ 1             │
│ 1       │ 1000               │ 2000          │ 3004        │ 3000             │ 1             │
│ 2       │ 10000              │ 20000         │ 30003       │ 30000            │ 1             │
│ 3       │ 100000             │ 200000        │ 300002      │ 300000           │ 1             │
└─────────┴────────────────────┴───────────────┴─────────────┴──────────────────┴───────────────┘
==============================================
             FIN DE LA MEDICIÓN
==============================================

## 4. Comparación de las predicciones

Al comparar los resultados, se observa que:

- totalVendidoInstrumentado aumenta proporcionalmente con la cantidad de ventas.
- ventaMayorInstrumentada también aumenta proporcionalmente, porque revisa todos los elementos.
- totalPorCiudadInstrumentado presenta un crecimiento proporcional por realizar un recorrido completo del arreglo.
- primeraVenta mantiene el mismo número de operaciones, aunque aumente el tamaño del arreglo.

Las predicciones coinciden con el comportamiento observado en las mediciones.

## 5. Clasificación Big O

1. totalVendidoInstrumentado: O(n)

Justificación:
Utiliza un ciclo for...of que visita cada venta una sola vez. Por eso, cuando aumenta la cantidad de ventas, también aumenta proporcionalmente el número de operaciones.

2. ventaMayorInstrumentada: O(n)

Justificación:
Recorre todas las ventas y realiza comparaciones para encontrar la venta con mayor valor. No utiliza ciclos anidados, por lo tanto su crecimiento es lineal.

3. totalPorCiudadInstrumentado: O(n)

Justificación:
Utiliza reduce() para recorrer todas las ventas y agrupar el dinero por ciudad. Cada elemento se procesa una sola vez. Por eso su complejidad es lineal.

4. primeraVenta: O(1)

Justificación:
Accede directamente a la primera posición del arreglo mediante ventas[0]. No necesita recorrer los demás elementos, por lo que su cantidad de operaciones permanece constante.

## 6. Conclusión

Con este reto se pudo observar cómo aumenta el trabajo de las funciones cuando crece la cantidad de datos.

Las funciones que recorren todos los elementos presentan un crecimiento lineal O(n), mientras que la función que accede directamente a una posición mantiene un comportamiento constante O(1).

También se comprobó la utilidad de generar datos automáticamente para realizar pruebas con diferentes tamaños de arreglos sin tener que escribir manualmente cada venta.

---Reto 7: Análisis de complejidad espacial----

## 1. Objetivo

Analizar el consumo de memoria de las funciones del motor de analítica de Café Origen. Se compararon dos formas de calcular el total vendido en una ciudad: una utilizando métodos encadenados (`map`, `filter` y `reduce`) y otra utilizando un único recorrido con `for...of`.

## 2. Implementación de las dos versiones

Se implementaron las siguientes funciones:

- `totalCiudadCadena(ventas, ciudad)`: utiliza `map`, `filter`, `map` y `reduce` para normalizar las ciudades, seleccionar las ventas correspondientes y calcular el total.
- `totalCiudadUnaPasada(ventas, ciudad)`: utiliza un ciclo `for...of` para realizar el cálculo directamente sin crear arreglos intermedios.

## 3. Prueba con 10.000 ventas

Se utilizó el generador `generarVentas(10000)` para crear 10.000 ventas aleatorias.

Ciudad analizada: Medellín.

| Característica       | Versión encadenada | Una pasada |
|----------------------|-------------------:|-----------:|
| Cantidad de ventas   | 10.000             | 10.000     |
| Recorridos           | 4                  | 1          |
| Arreglos intermedios | 3                  | 0          |
| Complejidad temporal | O(n)               | O(n)       |
| Complejidad espacial | O(n)               | O(1)       |
| Total vendido        | 503.565.000        |503.565.000 |

**Resultado:** las dos funciones devolvieron exactamente el mismo valor, por lo tanto, ambas realizan correctamente el cálculo.

## 4. Análisis de complejidad temporal

La versión encadenada realiza cuatro operaciones principales:

1. `map()` recorre las ventas y crea un nuevo arreglo con las ciudades normalizadas.
2. `filter()` recorre ese arreglo y selecciona las ventas de la ciudad indicada.
3. `map()` crea otro arreglo con los valores de las ventas seleccionadas.
4. `reduce()` recorre los valores y calcula la suma total.

Aunque se realizan cuatro recorridos, la complejidad temporal sigue siendo O(n), porque en Big O se ignoran las constantes. Por eso O(4n) se simplifica a O(n).

La versión de un solo recorrido utiliza `for...of` y realiza el cálculo directamente en una sola iteración sobre las ventas. Su complejidad temporal también es O(n).

## 5. Análisis de complejidad espacial

La versión encadenada tiene complejidad espacial O(n), porque crea tres arreglos intermedios. Además, el primer `map()` crea una copia de cada objeto de venta con la ciudad normalizada.

La versión de un solo recorrido tiene complejidad espacial O(1), porque solamente utiliza una variable acumuladora y una variable para la ciudad normalizada. No crea arreglos adicionales.

## 6. Clasificación espacial de las funciones del motor

| Función              | Complejidad espacial | Justificación                                    |
|----------------------|----------------------|--------------------------------------------------|
| `valorVenta`         | O(1)                 | Realiza una multiplicación y devuelve un número. |
| `totalVendido`       | O(1)                 | Utiliza un acumulador.                           |
| `totalUnidades`      | O(1)                 | Utiliza una variable acumuladora.                |
| `ventaMayorValor`    | O(1)                 | Guarda solamente la venta de mayor valor.        |
| `ventasDeCiudad`     | O(1)                 | Acumula el total sin crear arreglos.             |
| `promedioPorVenta`   | O(1)                 | Utiliza dos variables acumuladoras.              |
| `totalVendidoM`      | O(n)                 | `filter()` y `map()` crean arreglos.             |
| `unidadesVendidasM`  | O(n)                 | Crea arreglos intermedios con `filter()` y `map()`. |
| `ventasPorCiudadM`   | O(n)                 | Crea arreglos con `filter()` y `map()`.          |
| `totalPorCiudad`     | O(n)                 | Crea un objeto para almacenar los totales por ciudad. |
|`unidadesPorProducto` | O(n)                 | Crea un objeto con las unidades acumuladas por producto. |
|`topProductosPorValor`| O(n)                 | Crea un objeto de acumulación y arreglos para ordenar y devolver el ranking. |
| `ventasDelDia`       | O(n)                 | `filter()` crea un arreglo con las ventas encontradas. |
| `clientesRecurrentes`| O(n)                 | Almacena los clientes recurrentes en un arreglo. |
| `clientesRecurrentesOptimizado` | O(n)      | Utiliza dos conjuntos (`Set`) para almacenar clientes. |
| `totalCiudadCadena`  | O(n)                 | Crea tres arreglos intermedios. |
|`totalCiudadUnaPasada`| O(1)                 | Utiliza variables auxiliares sin crear arreglos. |
| `clientesRecurrentesSet` | Identifica clientes recurrentes utilizando conjuntos. | O(n) promedio | O(u) | Recorre las ventas una vez y utiliza dos conjuntos para identificar clientes repetidos. |
| `comprasPorCliente` | Cuenta cuántas compras realizó cada cliente. | O(n) promedio | O(u) | Recorre las ventas y almacena el conteo de cada cliente en un Map. |
| `clientesRecurrentesMap` | Identifica clientes con más de una compra utilizando un Map. | O(n) promedio | O(u) | Cuenta las compras por cliente y después identifica los que tienen más de una. |
| `comboRegalo` | Busca dos productos que sumen un presupuesto. | O(p²) | O(1) | Compara cada producto con los siguientes mediante recorridos anidados. |
| `comboRegaloOptimizado` | Busca una combinación de dos productos utilizando un Map. | O(p) promedio | O(p) | Recorre el catálogo una vez y consulta los precios complementarios en un Map. |
| `productoEstrellaPorCiudad` | Encuentra el producto con más apariciones en cada ciudad. | O(n) promedio | O(c × p) | Utiliza Maps anidados para contar productos por ciudad. |
| `primerClienteUnico` | Encuentra el primer cliente que realizó una sola compra. | O(n) promedio | O(u) | Cuenta las compras con un Map y realiza otro recorrido para encontrar el primer cliente único. |
| `mejorSemanaBruta` | Busca la semana con mayores ventas mediante ventanas repetidas. | O(n × k) | O(1) | Calcula nuevamente la suma de cada ventana de k días. |
| `mejorSemana` | Encuentra la semana con mayores ventas utilizando ventana deslizante. | O(n) | O(1) | Reutiliza la suma anterior, restando el primer día y agregando el siguiente. |
| `parMasCercano` | Busca dos productos cuyo precio se acerque al presupuesto. | O(p log p) | O(p) | Ordena una copia del catálogo y utiliza dos punteros para buscar la combinación. |


**Nota:** En las funciones que agrupan por ciudad o producto, el espacio depende de la cantidad de elementos diferentes encontrados. En el peor caso puede crecer proporcionalmente a n.

## 7. Decisión para el motor de analítica

Se recomienda utilizar `totalCiudadUnaPasada()` como implementación principal del motor.

Aunque las dos versiones tienen complejidad temporal O(n), la versión de un solo recorrido utiliza menos memoria porque no crea arreglos intermedios.

La versión encadenada se conserva para demostrar la comparación entre ambos enfoques y porque puede resultar más sencilla de leer en algunos casos.

Esta decisión busca mejorar el uso de los recursos del servidor, especialmente cuando se trabaja con grandes cantidades de ventas y existe una limitación de memoria.

## 8. Conclusión

Con este reto se comprobó que dos algoritmos pueden tener la misma complejidad temporal y consumir cantidades diferentes de memoria.

La versión encadenada y la versión de un solo recorrido obtuvieron el mismo resultado con 10.000 ventas. Sin embargo, la segunda utiliza menos memoria, porque trabaja directamente con cada venta y no necesita crear arreglos adicionales.

Por lo tanto, al desarrollar un motor de analítica no solamente es importante analizar cuánto tarda una función, sino también cuánta memoria necesita para ejecutarse.

--Reto 8-------
## Reto de rendimiento – Análisis del motor de analítica (v0.2)

### 1. Objetivo

Analizar el rendimiento de las funciones desarrolladas para Café Origen, utilizando ventas generadas aleatoriamente mediante `generador.js`.

Se busca identificar la complejidad temporal y espacial de las funciones, medir su comportamiento con diferentes cantidades de datos y proponer optimizaciones.

### 2. Pruebas realizadas

Se ejecutó el archivo `src/medir.js` para medir las operaciones de algunas funciones con 100, 1.000, 10.000 y 100.000 ventas.

También se realizaron mediciones de tiempo con 10.000 ventas para las 17 funciones del motor de analítica. Cada medición de tiempo corresponde a la mediana de cinco ejecuciones.

### 3. Resultados obtenidos

**Medición de operaciones:**

| Cantidad de ventas | Total vendido | Venta mayor | Total por ciudad | Primera venta |
|---:|---:|---:|---:|---:|
| 100 | 200 | 399 | 300 | 1 |
| 1.000 | 2.000 | 3.999 | 3.000 | 1 |
| 10.000 | 20.000 | 39.999 | 30.000 | 1 |
| 100.000 | 200.000 | 399.999 | 300.000 | 1 |

**Medición de tiempo con 10.000 ventas:**

| Función | Tiempo (ms) |
|---|---:|
| valorVenta (10.000 llamadas) | 1.5468 |
| totalVendido | 1.081 |
| totalUnidades | 0.7469 |
| ventaMayorValor | 1.5618 |
| ventasDeCiudad | 2.3453 |
| promedioPorVenta | 0.222 |
| totalVendidoM | 0.8922 |
| unidadesVendidasM | 0.9649 |
| ventasPorCiudadM | 1.8493 |
| totalPorCiudad | 2.072 |
| unidadesPorProducto | 0.8186 |
| topProductosPorValor | 1.148 |
| ventasDelDia | 0.572 |
| clientesRecurrentes | 608.8774 |
| clientesRecurrentesOptimizado | 2.0003 |
| totalCiudadCadena | 1.229 |
| totalCiudadUnaPasada | 0.666 |

### 4. Análisis de resultados

Al revisar los resultados se identificó que `clientesRecurrentes` fue la función que más tiempo tardó, con 608.8774 ms. Esto se debe a sus recorridos anidados y búsquedas repetidas, que producen una complejidad temporal O(n²).

En cambio, `clientesRecurrentesOptimizado`, que utiliza conjuntos `Set`, tardó 2.0003 ms y tiene una complejidad temporal promedio O(n).

También se compararon las funciones `totalCiudadCadena` y `totalCiudadUnaPasada`. La segunda obtuvo un menor tiempo de ejecución porque realiza el cálculo en un solo recorrido y no crea arreglos intermedios.

### 5. Predicciones

A partir de las complejidades identificadas, se realizaron proyecciones para un millón de ventas.

Las funciones lineales podrían aumentar su tiempo aproximadamente 100 veces respecto a la medición de 10.000 ventas. En cambio, la función original `clientesRecurrentes`, al tener complejidad cuadrática, podría aumentar su tiempo aproximadamente 10.000 veces.

Estas proyecciones son estimaciones teóricas y no resultados de una ejecución real con un millón de ventas.

### 6. Optimizaciones propuestas

Se identificaron las siguientes oportunidades de mejora:

- Priorizar la versión optimizada de `clientesRecurrentes`, que utiliza `Set`.
- Evitar recorridos innecesarios sobre el mismo arreglo.
- Reducir la creación de arreglos intermedios cuando se pueda realizar el cálculo en una sola pasada.
- Reutilizar información agrupada por ciudad o producto cuando sea necesario ejecutar varios reportes.

### 7. Conclusiones

Las pruebas permitieron comprobar que la complejidad de los algoritmos influye en el tiempo de ejecución a medida que aumenta la cantidad de datos.

La comparación entre las dos versiones de `clientesRecurrentes` mostró una mejora importante al utilizar conjuntos `Set` en lugar de recorridos anidados.

También se comprobó que realizar operaciones en una sola pasada puede reducir el tiempo y el uso de memoria adicional.

Este ejercicio permitió aplicar los conceptos de complejidad temporal y espacial a funciones desarrolladas en JavaScript y reconocer la importancia de optimizar el código.

### 8. Revisión por un compañero

### 9. Revisión técnica del informe v0.2

**Revisor:** Compañero (revisión técnica del ejercicio).

**Observación recibida:**

El informe presenta correctamente las mediciones y las complejidades de las funciones. Sin embargo, es importante aclarar que las proyecciones para un millón de ventas son estimaciones matemáticas y no tiempos obtenidos mediante una ejecución real. También se debe tener en cuenta que `topProductosPorValor` depende de la cantidad de productos diferentes que se deben ordenar.

**Respuesta a la observación:**

Se tuvo en cuenta la observación. En el informe se aclaró que las proyecciones son aproximaciones basadas en las mediciones realizadas con 10.000 ventas. También se especificó que `topProductosPorValor` tiene una complejidad O(n + p log p), donde p representa la cantidad de productos diferentes. Para el generador utilizado en este ejercicio, se trabaja con cinco productos, por lo que el costo de ordenamiento se mantiene limitado.

**Resultado de la revisión:**

---DÍA 3---
# Día 3 – Optimización de clientes recurrentes

## 1. Entender el problema

El objetivo de este ejercicio es optimizar la función que identifica los clientes que realizaron más de una compra.

**Entrada:** un arreglo de ventas. Cada venta contiene información del cliente mediante la propiedad `cliente`.

**Salida:** un arreglo con los identificadores de los clientes que aparecen más de una vez.

**Restricciones:**
- Las tres versiones deben devolver los mismos clientes.
- El orden de los resultados puede cambiar.
- Las versiones optimizadas deben procesar 100.000 ventas en menos de un segundo.
- Se deben utilizar las estructuras `Set` y `Map`.

## 2. Ejemplos y casos borde

Se identificaron los siguientes casos para comprobar el funcionamiento:

| Caso                    | Entrada            | Resultado esperado |
|-------------------------|--------------------|--------------------|
| Arreglo vacío           | `[]`               | `[]`               |
| Un solo cliente         | C01                | `[]`               |
| Cliente repetido        | C01, C02, C01      | C01                |
|Varios clientes repetidos| C01, C02, C01, C02 | C01, C02           |
| Ningún cliente repetido | C01, C02, C03      | `[]`               |

También se realizaron pruebas con los datos originales del Día 1 y con 5.000 ventas generadas aleatoriamente.

## 3. Fuerza bruta

La primera solución fue `clientesRecurrentes`, implementada mediante recorridos anidados y búsquedas con `includes()`.

Esta solución compara los clientes y verifica si ya fueron agregados al arreglo de recurrentes.

**Complejidad temporal:** O(n²).

**Complejidad espacial:** O(n), porque puede almacenar hasta n clientes recurrentes.

El problema de esta implementación es que realiza búsquedas repetidas y aumenta considerablemente el tiempo cuando crece la cantidad de ventas.

## 4. Idea de optimización

Para evitar las búsquedas repetidas se utilizaron dos estructuras de datos:

**Solución con Set:**

- `vistos`: guarda los clientes que ya aparecieron.
- `recurrentes`: guarda los clientes que aparecen más de una vez.
- `has()` permite consultar si un cliente ya existe.
- `add()` permite agregar clientes sin duplicarlos.

Su complejidad temporal promedio es O(n) y su complejidad espacial es O(u), donde u representa la cantidad de clientes diferentes.

**Solución con Map:**

Se implementó `comprasPorCliente(ventas)` para contar cuántas compras realizó cada cliente.

- `set()` guarda y actualiza la cantidad de compras.
- `get()` permite consultar el contador.
- `has()` permite comprobar si el cliente ya tiene un registro.

Después, `clientesRecurrentesMap(ventas)` obtiene los clientes cuyo contador es mayor que uno.

Su complejidad temporal promedio es O(n) y su complejidad espacial es O(u).

## 5. Implementación y pruebas

Se implementaron las funciones:

- `clientesRecurrentesSet(ventas)`.
- `comprasPorCliente(ventas)`.
- `clientesRecurrentesMap(ventas)`.

Se compararon las tres versiones ordenando sus resultados antes de verificar si eran iguales.

**Resultados de las pruebas:**

| Conjunto de prueba          | Original vs. Set | Original vs. Map |
|-----------------------------|------------------|------------------|
| Datos del Día 1 (12 ventas) | Correcto         | Correcto         |
| 5.000 ventas generadas      | Correcto         | Correcto         |

Las dos comparaciones devolvieron `true` en ambos conjuntos de prueba.

## 6. Medición del rendimiento

Se utilizaron `console.time()` y `console.timeEnd()` para medir el tiempo de ejecución de las tres versiones.

**Resultados obtenidos:**

| Cantidad de ventas | Original   | Set       | Map      |
|-------------------:|-----------:|----------:|---------:|
| 1.000              | 8.58 ms    | 0.659 ms  | 2.358 ms |
| 10.000             | 690.326 ms | 6.899 ms  | 7.332 ms |
| 100.000            | No medida  | 65.856 ms | 51.045 ms|


### Análisis de resultados

Las versiones con Set y Map lograron procesar 100.000 ventas en menos de un segundo.

Con 100.000 ventas:
- La versión Set tardó 65.856 ms.
- La versión Map tardó 51.045 ms.

En esta prueba, Map obtuvo el menor tiempo con 100.000 ventas. Sin embargo, ambas soluciones cumplen el objetivo.

La versión original pasó de 8.58 ms con 1.000 ventas a 690.326 ms con 10.000 ventas, mostrando el crecimiento considerable de su costo.

## 7. Intercambio entre tiempo y memoria

La optimización permite reducir el tiempo de ejecución, pero utiliza estructuras adicionales en memoria.

La versión con Set mantiene dos conjuntos: uno para los clientes vistos y otro para los recurrentes.

La versión con Map almacena los clientes y la cantidad de compras de cada uno.

En ambos casos, la memoria adicional tiene complejidad O(u), donde u es la cantidad de clientes diferentes. En el peor caso, puede ser O(n).

Esto significa que se utiliza más memoria para evitar búsquedas repetidas y mejorar el tiempo de ejecución.

Es un intercambio conveniente para este ejercicio porque las nuevas versiones procesan 100.000 ventas en menos de un segundo.

## 8. Conclusiones

En este ejercicio se aplicó el método de resolución de retos: entender el problema, identificar casos de prueba, analizar la fuerza bruta, proponer una optimización, implementarla y comprobar sus resultados.

Se comprobó que utilizar Set y Map permite reducir la complejidad temporal promedio de O(n²) a O(n).

Las pruebas confirmaron que las tres versiones devuelven los mismos clientes y que las soluciones optimizadas cumplen el límite de tiempo establecido.

Finalmente, se identificó que mejorar el tiempo de ejecución implica utilizar memoria adicional para almacenar los clientes y sus registros.

Por lo tanto, las estructuras Set y Map son alternativas eficientes para resolver el problema de clientes recurrentes.

## Complementos y conteo de frecuencias con Map

### 1. Entender el problema

Se desarrollaron tres funciones:

- `comboRegalo(catalogo, valor)`: encontrar dos productos distintos cuyos precios sumen el valor de la tarjeta.
- `productoEstrellaPorCiudad(ventas)`: encontrar el producto que más veces aparece en las ventas de cada ciudad.
- `primerClienteUnico(ventas)`: encontrar el primer cliente que aparece una sola vez en todo el historial.

### 2. Solución por fuerza bruta

Se implementó `comboRegalo` utilizando dos ciclos anidados para probar todos los pares posibles.

Complejidad:
- Tiempo: O(n²).
- Espacio adicional: O(1).

### 3. Optimización con Map

Se implementó `comboRegaloOptimizado` utilizando un Map para guardar los precios que ya fueron recorridos.

Para cada producto se calcula el complemento:

valor - precio

Si el complemento ya está en el Map, se devuelve la combinación. De lo contrario, se guarda el producto actual.

Complejidad:
- Tiempo promedio: O(n).
- Espacio: O(n).

### 4. Traza de la combinación de $87.000

| Producto      | Precio | Complemento | Resultado     |
|---------------|-------:|------------:|---------------|
| Nariño 250 g  | 26.000 | 61.000      | No encontrado |
| Huila 500 g   | 42.000 | 45.000      | No encontrado |
| Sierra 500 g  | 45.000 | 42.000      | Encontrado    |

La función devuelve Origen Huila 500 g y Origen Sierra 500 g.

### 5. Producto estrella por ciudad

Se utilizó un Map por ciudad y otro Map para contar las apariciones de cada producto.

Resultados con los datos del Día 1:

| Ciudad   | Producto estrella   | Apariciones |
|----------|---------------------|------------:|
| Medellín | Origen Huila 500 g  | 2           |
| Bogotá   | Origen Nariño 250 g | 3           |
| Cali     | Prensa francesa     | 1           |
| Pereira  | Origen Huila 500 g  | 1           |

Regla de desempate: si dos productos tienen la misma frecuencia, se conserva el que apareció primero en el historial.

Complejidad:
- Tiempo promedio: O(n).
- Espacio: O(n).

### 6. Primer cliente único

Se utilizó un Map para contar las compras de cada cliente.

Se realizaron dos recorridos:
1. Contar las compras de cada cliente.
2. Recorrer nuevamente las ventas y devolver el primer cliente cuyo conteo sea igual a uno.

Resultado: C04.

Complejidad:
- Tiempo promedio: O(n).
- Espacio: O(u), donde u es la cantidad de clientes diferentes.

### 7. Pruebas realizadas

- Tarjeta de $87.000: combinación encontrada.
- Tarjeta de $61.000: combinación encontrada.
- Tarjeta de $50.000: devuelve null.
- Catálogo vacío: devuelve null.
- Ventas vacías: devuelve un Map vacío y null.
- Empate de productos: gana el que aparece primero.
- Primer cliente único: devuelve C04.

### 8. Conclusión

El uso de Map permite resolver búsquedas de complementos y conteos de frecuencias en tiempo lineal promedio.

La solución optimizada evita comparar todos los pares del catálogo y permite contar productos y clientes mediante claves y valores.


## Ventana deslizante y dos punteros

### 1. Mejor semana por fuerza bruta

Se implementó `mejorSemanaBruta(dias, k)`, que calcula desde cero la suma de cada bloque de k días y conserva el bloque con mayor total.

Complejidad:
- Tiempo: O(n × k).
- Espacio: O(1).

### 2. Mejor semana con ventana deslizante

Se implementó `mejorSemana(dias, k)`.

Primero calcula la suma de los primeros k días. Después, para avanzar la ventana, suma el nuevo día y resta el día que sale.

Complejidad:
- Tiempo: O(n).
- Espacio: O(1).

### 3. Traza de las tres primeras ventanas

| Ventana | Días | Total |
|---|---|---:|
| 1 | 1 al 7 | 3230 |
| 2 | 2 al 8 | 3210 |
| 3 | 3 al 9 | 3090 |

### 4. Resultado de septiembre

La mejor semana comienza en el día 24 y termina en el día 30.

Total: 3670 miles de pesos ($3.670.000).

### 5. Comparación de las versiones

Se compararon la fuerza bruta y la ventana deslizante con:
- Los 30 días de septiembre.
- 100.000 días generados aleatoriamente.

Las dos versiones devolvieron los mismos resultados en ambos conjuntos de prueba.

### 6. Dos punteros: par más cercano

Se implementó `parMasCercano(precios, presupuesto)` utilizando dos punteros sobre una copia del catálogo ordenada de menor a mayor precio.

Si la suma supera el presupuesto, se mueve el puntero derecho. Si no lo supera, se guarda la combinación y se mueve el izquierdo para buscar una suma mayor.

Complejidad:
- Ordenamiento: O(n log n).
- Recorrido con dos punteros: O(n).
- Complejidad total: O(n log n).
- Espacio adicional: O(n), por la copia ordenada.

### 7. Resultados de las pruebas

| Presupuesto | Resultado | Total |
|---:|---|---:|
| 100.000 | Filtros de papel + Origen Huila 1 kg | 97.000 |
| 140.000 | Origen Sierra 500 g + Prensa francesa | 140.000 |
| 40.000 | Sin combinación | null |

También se comprobó que:
- Si k es mayor que la cantidad de días, se devuelve null.
- Si no hay dos productos que respeten el presupuesto, se devuelve null.
- La suma encontrada nunca supera el presupuesto.

### 8. Conclusión

La ventana deslizante evita volver a sumar todos los elementos de cada bloque, reduciendo el tiempo de O(n × k) a O(n).

La técnica de dos punteros permite buscar una combinación válida mediante un recorrido lineal después de ordenar los precios. El costo total es O(n log n).

---

# CIERRE GENERAL DEL PROYECTO – CAFÉ ORIGEN

## 1. Resumen de los 12 MiniRetos

Durante el desarrollo del proyecto se trabajaron diferentes problemas de análisis de ventas. Cada reto permitió practicar estructuras de datos, recorridos, optimización de algoritmos y medición del rendimiento.

### MiniReto 1. Análisis básico de ventas

Se implementaron funciones para consultar información de las ventas, como el valor de una venta, el total vendido, las unidades vendidas, la venta de mayor valor, el promedio por venta y las ventas de una ciudad.

**Estrategia:** utilizar ciclos para recorrer los arreglos y acumuladores para obtener los resultados.

### MiniReto 2. Pruebas y casos borde

Se probaron las funciones con arreglos completos, arreglos de un solo elemento y arreglos vacíos. También se realizaron trazas manuales para comprobar los cálculos.

**Estrategia:** identificar las entradas especiales, establecer resultados esperados y comparar estos resultados con la ejecución del programa.

### MiniReto 3. Métodos de arreglos y agrupación

Se implementaron versiones con `filter()`, `map()` y `reduce()`. También se trabajó con agrupaciones por ciudad y producto, y con la selección de los productos más vendidos por valor.

**Estrategia:** dividir el procesamiento en filtrado, transformación y acumulación. Se utilizaron objetos como diccionarios para agrupar información.

### MiniReto 4. Depuración y normalización de datos

Se corrigieron problemas al agrupar ciudades que tenían diferencias de espacios o mayúsculas y minúsculas.

**Estrategia:** utilizar `trim()` y `toLowerCase()` para normalizar los nombres antes de utilizarlos como claves.

### MiniReto 5. Generación de datos

Se creó un generador de ventas que permite producir diferentes cantidades de registros para probar el motor de analítica.

**Estrategia:** utilizar arreglos de productos y ciudades, seleccionar valores aleatorios y construir registros con la misma estructura de los datos originales.

### MiniReto 6. Medición de operaciones

Se analizaron las operaciones realizadas por las funciones con diferentes cantidades de ventas: 100, 1.000, 10.000 y 100.000 registros.

**Estrategia:** contar las operaciones y observar cómo aumenta el trabajo cuando crece el tamaño de los datos.

### MiniReto 7. Complejidad espacial

Se estudió la cantidad de memoria adicional que utilizan los algoritmos, comparando soluciones que crean estructuras nuevas con otras que trabajan directamente sobre los datos.

**Estrategia:** identificar arreglos, objetos, conjuntos y mapas adicionales para estimar el espacio utilizado.

### MiniReto 8. Medición del rendimiento

Se midieron los tiempos de ejecución de las funciones y se compararon diferentes implementaciones.

**Estrategia:** ejecutar varias pruebas, utilizar la mediana de los tiempos y analizar los resultados sin confundir las mediciones con estimaciones.

### MiniReto 9. Clientes recurrentes

Se desarrollaron diferentes soluciones para identificar clientes que realizan más de una compra.

**Estrategia:** comenzar con recorridos anidados y búsquedas con `includes()`. Después se optimizó el proceso utilizando `Set` y `Map`, reduciendo el tiempo promedio de O(n²) a O(n).

### MiniReto 10. Análisis mediante Map y búsqueda de combinaciones

Se implementaron funciones para encontrar dos productos que sumen un presupuesto, identificar el producto más vendido por ciudad y encontrar el primer cliente que aparece una sola vez.

**Estrategia:** utilizar `Map` para almacenar frecuencias y búsquedas por precio. Se comparó una solución de fuerza bruta con otra que utiliza complementos y consultas en tiempo promedio constante.

### MiniReto 11. Ventana deslizante

Se buscó el período de siete días con mayores ventas, comparando una solución de fuerza bruta con una optimizada.

**Estrategia:** reutilizar la suma de la ventana anterior, restando el valor que sale y agregando el nuevo valor. Se redujo la complejidad temporal de O(n × k) a O(n).

### MiniReto 12. Dos punteros

Se implementó una búsqueda de dos productos cuya suma fuera la más cercana a un presupuesto sin superarlo.

**Estrategia:** ordenar una copia del catálogo y utilizar dos punteros. Según el resultado de la suma, se mueve el puntero izquierdo o el derecho. La complejidad total es O(n log n), considerando el ordenamiento.

## 2. Estrategias de optimización utilizadas

A lo largo del proyecto se aplicaron diferentes técnicas para mejorar las soluciones iniciales:

| Técnica | Aplicación | Beneficio |
|---|---|---|
| Diccionarios con objetos | Agrupación por ciudad y producto | Evitar búsquedas repetidas y organizar los datos por claves. |
| Métodos de arreglos | `filter()`, `map()` y `reduce()` | Separar las etapas de procesamiento. |
| Normalización | `trim()` y `toLowerCase()` | Evitar grupos duplicados por diferencias de escritura. |
| Set | Clientes recurrentes | Consultar elementos y evitar duplicados. |
| Map | Conteos y búsquedas | Almacenar claves y frecuencias de manera eficiente. |
| Complementos | Combinaciones de productos | Evitar comparar todos los pares del catálogo. |
| Ventana deslizante | Mejor semana de ventas | Evitar recalcular la suma de cada ventana. |
| Dos punteros | Par más cercano al presupuesto | Resolver la búsqueda con un recorrido lineal después de ordenar. |

## 3. Resultado final

El proyecto evolucionó desde funciones básicas de consulta hasta un motor de analítica capaz de procesar conjuntos grandes de ventas generadas.

En la versión 1.0, el reporte reúne diferentes análisis:

- Resumen general de ventas.
- Ventas por ciudad.
- Unidades vendidas por producto.
- Productos principales.
- Ventas de una fecha específica.
- Clientes recurrentes.
- Producto estrella por ciudad.
- Combinación de productos para un presupuesto.
- Primer cliente único para una posible asignación de cupón.
- Mejor semana de ventas.
- Par de productos más cercano a un presupuesto.

También se incorporó la posibilidad de ejecutar el reporte con los datos originales o generar una cantidad determinada de ventas desde la terminal.

## 4. Conclusión general

El desarrollo de Café Origen permitió comprender que resolver un problema no consiste solamente en obtener el resultado correcto. También es importante analizar cuántas operaciones realiza el algoritmo y cuánta memoria necesita.

Las primeras soluciones permitieron comprender los problemas mediante ciclos y recorridos directos. Posteriormente, se utilizaron estructuras como `Set` y `Map`, además de técnicas como ventana deslizante y dos punteros, para reducir operaciones innecesarias.

Las pruebas con diferentes cantidades de datos ayudaron a identificar las ventajas y limitaciones de cada implementación. También se comprobó que una versión optimizada no necesariamente tarda menos en todas las mediciones, especialmente cuando realiza análisis adicionales.

Finalmente, se consolidaron los aprendizajes en el motor de analítica v1.0, integrando las funciones desarrolladas, las pruebas y los reportes de rendimiento.