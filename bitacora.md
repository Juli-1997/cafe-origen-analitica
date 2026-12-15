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

