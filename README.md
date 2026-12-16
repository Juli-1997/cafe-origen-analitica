
# Café Origen - Motor de Analítica v1.0

## Descripción

Café Origen es un proyecto académico desarrollado en JavaScript y Node.js. Su objetivo es analizar un conjunto de ventas simuladas para obtener información sobre el comportamiento de las ventas, los productos y los clientes.

El proyecto implementa diferentes estrategias de análisis y optimización de algoritmos, utilizando estructuras de datos y técnicas como Set, Map, ventana deslizante y dos punteros.

## Requisitos

- Node.js instalado.
- Visual Studio Code u otro editor de código.
- Terminal para ejecutar los archivos.

No es necesario instalar dependencias adicionales.

## Cómo ejecutar el proyecto

Abrir la terminal en la carpeta principal del proyecto y ejecutar:

```bash
node src/reporte.js
```

Este comando utiliza los datos originales del proyecto.

### Ejecutar con ventas generadas

También es posible generar diferentes cantidades de ventas:

```bash
node src/reporte.js 10000
```

```bash
node src/reporte.js 100000
```

El número indicado representa la cantidad de ventas que se utilizarán para generar el reporte.

## Funcionalidades del reporte v1.0

El reporte presenta doce secciones:

1. Resumen general de ventas.
2. Total vendido por ciudad.
3. Unidades vendidas por producto.
4. Top 3 productos por valor generado.
5. Resumen de un día con ventas.
6. Resumen de un día sin ventas.
7. Identificación de clientes recurrentes.
8. Producto estrella por ciudad.
9. Combinación de productos para un regalo.
10. Identificación de un cliente para cupón.
11. Mejor semana de ventas mediante ventana deslizante.
12. Combinación de productos más cercana a un presupuesto.

## Preguntas que responde

- ¿Cuánto dinero se ha vendido en total?
- ¿Cuántas unidades se han vendido?
- ¿Cuál es el ticket promedio?
- ¿Cuánto se ha vendido en cada ciudad?
- ¿Qué productos generan más dinero?
- ¿Qué clientes han comprado más de una vez?
- ¿Cuál es el producto más vendido en cada ciudad?
- ¿Qué combinación de productos se ajusta a un presupuesto?
- ¿Qué cliente realizó una sola compra?
- ¿Cuál fue la mejor semana de ventas?
- ¿Qué combinación de productos se acerca más a un presupuesto determinado?
- ¿Qué ocurre cuando se consulta un día sin ventas?

## Generación y medición de operaciones

Para generar datos y medir el crecimiento de las funciones del motor de analítica:

```bash
node src/medir.js
```

El programa permite comparar las operaciones realizadas con 100, 1.000, 10.000 y 100.000 ventas.

## Pruebas de rendimiento

Para medir el tiempo de ejecución de las funciones:

```bash
node src/prueba-rendimiento.js
```

Para comparar los reportes v0.1 y v1.0:

```bash
node src/medir-reportes.js
```

La comparación utiliza cinco ejecuciones por versión y tamaño de datos, y calcula la mediana de los tiempos.


## Estructura del proyecto

```text
cafe-origen-analitica/
│
├── src/
│   ├── analitica.js
│   ├── catalogo.js
│   ├── datos.js
│   ├── explorar.js
│   ├── generador.js
│   ├── ventas-diarias.js
│   │
│   ├── reporte.js
│   ├── reporte-v01.js
│   │
│   ├── medir.js
│   ├── medir-clientes-dia3.js
│   ├── medir-reportes.js
│   ├── prueba-rendimiento.js
│   │
│   ├── prueba.js
│   ├── verificar.js
│   ├── pruebas-grandes.js
│   ├── prueba-analisis-dia3.js
│   ├── prueba-clientes-dia3.js
│   ├── prueba-combo-regalo.js
│   ├── prueba-complejidad-espacial.js
│   ├── prueba-par-cercano.js
│   ├── prueba-recurrentes.js
│   └── prueba-semana.js
│
├── bitacora.md
├── RENDIMIENDO.md
└── README.md
```

## Estrategias de optimización utilizadas

- **Set:** permite identificar clientes recurrentes evitando búsquedas repetidas.
- **Map:** permite contar compras y agrupar información por cliente, ciudad o producto.
- **Frecuencia:** permite identificar productos más vendidos y clientes únicos.
- **Ventana deslizante:** permite calcular la mejor semana reutilizando resultados anteriores.
- **Dos punteros:** permite buscar combinaciones de productos después de ordenar el catálogo.
- **Recorrido único:** reduce la creación de arreglos intermedios y el uso adicional de memoria.

## Documentación

- `bitacora.md`: registra el desarrollo y los resultados de los 12 MiniRetos.
- `RENDIMIENDO.md`: contiene el análisis de complejidad, mediciones, proyecciones y comparación de rendimiento.
- `README.md`: explica el propósito, las funcionalidades y la ejecución del proyecto.

## Versión

**v1.0** - Integración del motor de analítica, optimización de algoritmos y generación del reporte completo.
