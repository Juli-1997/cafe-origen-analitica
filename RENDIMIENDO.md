# Informe técnico de rendimiento – Café Origen

**Versión:** v0.2  
**Tamaño de referencia:** 10.000 ventas  
**Herramienta de medición:** Node.js  
**Método:** mediana de 5 ejecuciones para las mediciones de tiempo.

## 1. Objetivo

Analizar el rendimiento de las funciones del motor de analítica de Café Origen, identificando su complejidad temporal y espacial. Se utilizan mediciones de operaciones y tiempos de ejecución para reconocer cuáles funciones podrían presentar problemas cuando aumente la cantidad de ventas.

## 2. Resultados de las funciones

| Función | ¿Qué hace? | Complejidad temporal | Complejidad espacial | Justificación | Tiempo con 10.000 ventas |
|---|---|---|---|---|---:|
| `valorVenta` | Calcula el valor de una venta. | O(1) por llamada | O(1) | Realiza una multiplicación y no recorre arreglos. | 1.5468 ms por 10.000 llamadas |
| `totalVendido` | Calcula el valor total de las ventas válidas. | O(n) | O(1) | Recorre las ventas una vez y acumula el resultado. | 1.081 ms |
| `totalUnidades` | Calcula la cantidad total de unidades vendidas. | O(n) | O(1) | Recorre el arreglo y mantiene un acumulador. | 0.7469 ms |
| `ventaMayorValor` | Encuentra la venta de mayor valor. | O(n) | O(1) | Revisa cada venta y conserva únicamente la mayor. | 1.5618 ms |
| `ventasDeCiudad` | Calcula el total de ventas válidas de una ciudad. | O(n) | O(1) | Recorre las ventas, compara la ciudad y acumula el valor. | 2.3453 ms |
| `promedioPorVenta` | Calcula el promedio del valor de las ventas. | O(n) | O(1) | Recorre las ventas y utiliza acumuladores para el total y la cantidad. | 0.222 ms |
| `totalVendidoM` | Calcula el total vendido usando métodos de arreglos. | O(n) | O(n) | Utiliza `filter`, `map` y `reduce`, creando arreglos intermedios. | 0.8922 ms |
| `unidadesVendidasM` | Calcula las unidades vendidas usando métodos de arreglos. | O(n) | O(n) | Filtra y transforma las ventas antes de reducir los resultados. | 0.9649 ms |
| `ventasPorCiudadM` | Calcula el total vendido en una ciudad usando métodos de arreglos. | O(n) | O(n) | Utiliza `filter`, `map` y `reduce`, creando arreglos intermedios. | 1.8493 ms |
| `totalPorCiudad` | Agrupa los valores vendidos por ciudad. | O(n) | O(c) | Recorre las ventas y acumula los resultados en un objeto. c representa las ciudades diferentes. |
2.072 ms |
| `unidadesPorProducto` | Agrupa las unidades vendidas por producto. | O(n) | O(p) | Recorre las ventas y acumula las unidades en un objeto por producto. p representa los productos diferentes. | 0.8186 ms |
| `topProductosPorValor` | Obtiene los productos con mayor valor vendido. | O(n + p log p) | O(p) | Acumula valores, convierte el objeto en entradas y ordena los productos. | 1.148 ms |
| `ventasDelDia` | Filtra las ventas de una fecha determinada. | O(n) | O(n) | Revisa las ventas y crea un arreglo con las coincidencias. | 0.572 ms |
| `clientesRecurrentes` | Identifica los clientes que realizaron compras repetidas. | O(n²) | O(n) | Utiliza recorridos anidados y búsquedas con `includes`, lo que aumenta el trabajo al crecer los datos. | 608.8774 ms |
| `clientesRecurrentesOptimizado` | Identifica clientes recurrentes utilizando conjuntos `Set`. | O(n) promedio | O(n) | Recorre las ventas una vez y utiliza conjuntos para consultar y almacenar clientes. | 2.0003 ms |
| `totalCiudadCadena` | Calcula el total de una ciudad usando varios métodos de arreglos. | O(n) | O(n) | Crea arreglos mediante `map` y `filter`, además de copiar y transformar información. | 1.229 ms |
| `totalCiudadUnaPasada` | Calcula el total de una ciudad en un solo recorrido. | O(n) | O(1) | Recorre las ventas una vez y acumula el resultado sin crear arreglos intermedios. | 0.666 ms |

**Nota:** n representa la cantidad de ventas, c la cantidad de ciudades diferentes y p la cantidad de productos diferentes. Para `totalPorCiudad`, `unidadesPorProducto` y `topProductosPorValor`, el costo adicional depende de la cantidad de categorías distintas. En el generador actual existen cuatro ciudades y cinco productos.

En `valorVenta`, el tiempo registrado corresponde a 10.000 llamadas, no a una sola llamada.

## 3. Mediciones de operaciones

Se instrumentaron cuatro funciones para contar operaciones con diferentes cantidades de ventas.

| Cantidad de ventas | Total vendido | Venta mayor | Total por ciudad | Primera venta |
|---:|---:|---:|---:|---:|
| 100 | 200 | 399 | 300 | 1 |
| 1.000 | 2.000 | 3.999 | 3.000 | 1 |
| 10.000 | 20.000 | 39.999 | 30.000 | 1 |
| 100.000 | 200.000 | 399.999 | 300.000 | 1 |

### Interpretación

- `totalVendido` aumenta proporcionalmente con la cantidad de ventas.
- `ventaMayor` también aumenta proporcionalmente porque necesita revisar todas las ventas.
- `totalPorCiudad` presenta un crecimiento lineal en las operaciones contadas.
- `primeraVenta` mantiene una operación, independientemente del tamaño del arreglo.

Estos resultados coinciden con las complejidades esperadas de las funciones instrumentadas.

## 4. Proyección para 1.000.000 de ventas

Se estima el tiempo de ejecución para un millón de ventas tomando como referencia las mediciones de 10.000 ventas.

Para las funciones lineales se utiliza un factor de 100. Para `clientesRecurrentes`, al ser cuadrática, se utiliza un factor de 10.000.

| Función | Tiempo con 10.000 ventas | Proyección con 1.000.000 de ventas |
|---|---:|---:|
| `valorVenta` (1.000.000 llamadas) | 1.5468 ms | 154.68 ms |
| `totalVendido` | 1.081 ms | 108.1 ms |
| `totalUnidades` | 0.7469 ms | 74.69 ms |
| `ventaMayorValor` | 1.5618 ms | 156.18 ms |
| `ventasDeCiudad` | 2.3453 ms | 234.53 ms |
| `promedioPorVenta` | 0.222 ms | 22.2 ms |
| `totalVendidoM` | 0.8922 ms | 89.22 ms |
| `unidadesVendidasM` | 0.9649 ms | 96.49 ms |
| `ventasPorCiudadM` | 1.8493 ms | 184.93 ms |
| `totalPorCiudad` | 2.072 ms | 207.2 ms |
| `unidadesPorProducto` | 0.8186 ms | 81.86 ms |
| `topProductosPorValor` | 1.148 ms | 114.8 ms |
| `ventasDelDia` | 0.572 ms | 57.2 ms |
| `clientesRecurrentes` | 608.8774 ms | 6.088.774 ms (aprox. 101.48 minutos) |
| `clientesRecurrentesOptimizado` | 2.0003 ms | 200.03 ms |
| `totalCiudadCadena` | 1.229 ms | 122.9 ms |
| `totalCiudadUnaPasada` | 0.666 ms | 66.6 ms |

Clasificación espacial de las funciones del motor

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


**Consideraciones:** estas proyecciones son aproximaciones matemáticas. El tiempo real puede cambiar por la memoria disponible, el procesador, Node.js y la distribución de los datos. Para `topProductosPorValor` se mantiene el número de productos del generador actual. La proyección de `valorVenta` corresponde a un millón de llamadas individuales.

## 5. Riesgos identificados

Los riesgos se ordenan teniendo en cuenta el crecimiento de la complejidad temporal, el uso de memoria y los resultados medidos.

### 1. `clientesRecurrentes` – Riesgo muy alto

Tiene complejidad O(n²). La medición con 10.000 ventas fue de 608.8774 ms. Al aumentar los datos, el número de comparaciones puede crecer considerablemente.

### 2. Funciones que crean arreglos intermedios – Riesgo de memoria

`totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM` y `totalCiudadCadena` crean arreglos adicionales durante el procesamiento.

Aunque su complejidad temporal es lineal, pueden utilizar más memoria cuando el volumen de ventas sea elevado.

### 3. `topProductosPorValor` – Riesgo dependiente de las categorías

La función necesita ordenar los productos. Su costo depende de la cantidad de productos diferentes. Si el catálogo crece mucho, también aumentará el trabajo de ordenamiento.

### 4. Funciones lineales – Riesgo moderado

Funciones como `totalVendido`, `totalUnidades`, `ventaMayorValor` y `ventasDelDia` necesitan recorrer las ventas. Su crecimiento es proporcional al tamaño de los datos, por lo que pueden tardar más cuando el volumen aumenta.

### 5. Funciones de complejidad constante – Riesgo bajo

`valorVenta` tiene complejidad O(1) por llamada y `primeraVenta` requiere una sola operación. Su costo no depende de recorrer todas las ventas.

## 6. Plan de optimización

La prioridad es optimizar `clientesRecurrentes`, porque fue la función con mayor tiempo de ejecución.

### Problema identificado

La versión original realiza recorridos anidados y utiliza `includes()` para comprobar si un cliente ya fue agregado. Esto provoca búsquedas repetidas.

### Solución aplicada

Se implementó `clientesRecurrentesOptimizado` utilizando dos conjuntos:

- `vistos`: almacena los clientes que ya aparecieron.
- `recurrentes`: almacena los clientes que aparecen más de una vez.

La función recorre las ventas una sola vez y utiliza `Set.has()` para consultar si un cliente ya existe.

### Resultado de la optimización

| Versión | Tiempo con 10.000 ventas |
|---|---:|
| Original | 608.8774 ms |
| Optimizada | 2.0003 ms |

La versión optimizada tardó aproximadamente 304 veces menos en esta medición.

### Otras mejoras posibles

- Evitar crear varios arreglos intermedios cuando se puede resolver el cálculo con un solo recorrido.
- Reutilizar información ya agrupada por ciudad o producto cuando se ejecuten varios reportes sobre las mismas ventas.
- Mantener estructuras de consulta para evitar buscar repetidamente los mismos datos.
- Evaluar el uso de índices o agrupaciones precalculadas si el volumen de información sigue creciendo.

## 7. Conclusiones

Las mediciones permiten identificar que no todas las funciones tienen el mismo comportamiento cuando aumenta la cantidad de ventas.

La principal dificultad encontrada fue `clientesRecurrentes`, cuya complejidad cuadrática provoca un crecimiento elevado del tiempo de ejecución.

La implementación optimizada con `Set` redujo considerablemente el tiempo y mejoró la escalabilidad.

También se comprobó que `totalCiudadUnaPasada` utiliza menos tiempo y memoria auxiliar que `totalCiudadCadena`, al realizar el cálculo directamente durante un único recorrido.

Por lo tanto, se recomienda priorizar las funciones cuadráticas y reducir la creación innecesaria de arreglos intermedios para mantener el rendimiento del motor de analítica.

## 8. Revisión del documento

El objetivo es identificar qué funciones requieren más recursos, cómo cambia su rendimiento al aumentar la cantidad de registros y qué optimizaciones se pueden aplicar al código.

## 9. Comparación del reporte v0.1 y v1.0

Se realizó una comparación del tiempo total de ejecución de las dos versiones del reporte, utilizando 10.000 y 100.000 ventas generadas.

Para cada versión y tamaño de datos se realizaron cinco ejecuciones. Se tomó la mediana de los tiempos registrados.

### Resultados

| Cantidad de ventas | Reporte v0.1 | Reporte v1.0 | Diferencia |
|---:|---:|---:|---:|
| 10.000 | 163.17 ms | 159.24 ms | 3.93 ms a favor de v1.0 |
| 100.000 | 195.92 ms | 236.18 ms | 40.26 ms a favor de v0.1 |

### Interpretación

Con 10.000 ventas, el reporte v1.0 tardó aproximadamente un 2.4 % menos que el reporte v0.1.

Sin embargo, con 100.000 ventas, el reporte v1.0 tardó aproximadamente un 20.6 % más.

Esto se debe tener en cuenta porque la versión 1.0 incorpora más funcionalidades y realiza cálculos adicionales, como:

- Identificación de clientes recurrentes.
- Producto estrella por ciudad.
- Búsqueda de combinaciones de regalo.
- Identificación de clientes para cupones.
- Cálculo de la mejor semana.
- Búsqueda de combinaciones de productos cercanas a un presupuesto.

Por lo tanto, las dos versiones no realizan exactamente la misma cantidad de trabajo. El reporte v1.0 ofrece más información, pero también ejecuta más operaciones.

### Consideraciones de la medición

Las mediciones corresponden a procesos completos de Node.js e incluyen el arranque del entorno y la generación aleatoria de las ventas.

Los datos generados pueden variar entre ejecuciones. Por esta razón, los tiempos representan una comparación aproximada y no una medición aislada de cada función.

### Conclusión de la comparación

La versión 1.0 amplía las capacidades analíticas del proyecto y utiliza estrategias de optimización como Set, Map, ventana deslizante y dos punteros.

Aunque el tiempo total no fue menor en todas las pruebas, las nuevas funcionalidades permiten responder más preguntas sobre las ventas y los clientes. La optimización debe evaluarse considerando tanto el tiempo de ejecución como la cantidad de trabajo realizado.
