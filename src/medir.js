const { generarVentas } = require("./generador");

const { performance } = require("node:perf_hooks");

const {
  valorVenta,
  totalVendido,
  totalUnidades,
  ventaMayorValor,
  ventasDeCiudad,
  promedioPorVenta,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentes,
  clientesRecurrentesOptimizado,
  totalCiudadCadena,
  totalCiudadUnaPasada
} = require("./analitica");


// ============================================================================
// FUNCIONES INSTRUMENTADAS
// ============================================================================

// 1. TOTAL VENDIDO
// Suma el valor de todas las ventas válidas.
// Cuenta cada elemento visitado y cada comparación.

function totalVendidoInstrumentado(ventas, contador) {

  let total = 0;

  for (const venta of ventas) {

    // Contar visita al elemento.
    contador.operaciones++;

    // Contar comparación.
    contador.operaciones++;

    if (venta.cantidad > 0) {
      total += venta.cantidad * venta.precio;
    }
  }

  return total;
}


// 2. VENTA MAYOR
// Busca la venta con el mayor valor total.
// Cuenta las visitas y las comparaciones realizadas.


function ventaMayorInstrumentada(ventas, contador) {

  let mayor = null;

  for (const venta of ventas) {

    // Contar visita al elemento.
    contador.operaciones++;

    // Contar comparación de cantidad.
    contador.operaciones++;

    if (venta.cantidad > 0) {

      // Contar comparación para verificar si existe un mayor.
      contador.operaciones++;

      if (mayor === null) {

        mayor = venta;

      } else {

        // Contar comparación entre los valores de las ventas.
        contador.operaciones++;

        if (
          venta.cantidad * venta.precio >
          mayor.cantidad * mayor.precio
        ) {
          mayor = venta;
        }
      }
    }
  }

  return mayor;
}



// 3. TOTAL POR CIUDAD
// Agrupa el dinero vendido por ciudad.
// Cuenta las visitas y las comparaciones.

function totalPorCiudadInstrumentado(ventas, contador) {

  return ventas.reduce((totales, venta) => {

    // Contar visita al elemento.
    contador.operaciones++;

    // Contar comparación de cantidad.
    contador.operaciones++;

    if (venta.cantidad > 0) {

      const ciudad = venta.ciudad.trim().toLowerCase();

      // Contar comparación para verificar si la ciudad existe.
      contador.operaciones++;

      if (totales[ciudad] === undefined) {
        totales[ciudad] = 0;
      }

      totales[ciudad] += venta.cantidad * venta.precio;
    }

    return totales;

  }, {});
}


// 4. PRIMERA VENTA
// Devuelve el primer elemento sin recorrer todo el arreglo.
// Su cantidad de operaciones es constante.

function primeraVenta(ventas, contador) {

  // Contar el acceso al primer elemento.
  contador.operaciones++;

  return ventas[0] || null;
}


// ============================================================================
// MEDICIÓN DE OPERACIONES
// ============================================================================

// Tamaños de los arreglos que vamos a probar.
const tamanos = [100, 1000, 10000, 100000];

// Arreglo donde guardaremos los resultados.
const resultados = [];

// Ejecutar las pruebas para cada tamaño.
for (const n of tamanos) {

  // Generar las ventas.
  const ventas = generarVentas(n);

  // Crear los contadores de operaciones.
  const contadorTotal = { operaciones: 0 };
  const contadorMayor = { operaciones: 0 };
  const contadorCiudad = { operaciones: 0 };
  const contadorPrimera = { operaciones: 0 };

  // Ejecutar las funciones instrumentadas.
  totalVendidoInstrumentado(ventas, contadorTotal);

  ventaMayorInstrumentada(ventas, contadorMayor);

  totalPorCiudadInstrumentado(ventas, contadorCiudad);

  primeraVenta(ventas, contadorPrimera);

  // Guardar los resultados.
  resultados.push({
    "Cantidad de ventas": n,
    "Total vendido": contadorTotal.operaciones,
    "Venta mayor": contadorMayor.operaciones,
    "Total por ciudad": contadorCiudad.operaciones,
    "Primera venta": contadorPrimera.operaciones
  });
}


// ============================================================================
// MOSTRAR RESULTADOS
// ============================================================================

console.log("\n==============================================");
console.log("       CAFÉ ORIGEN - MEDICIÓN DE OPERACIONES");
console.log("==============================================");

console.table(resultados);

console.log("==============================================");
console.log("             FIN DE LA MEDICIÓN");
console.log("==============================================");


// ============================================================================
// MEDICIÓN DE TIEMPO DE LAS FUNCIONES DEL MOTOR
// ============================================================================

// Generar un mismo conjunto de 10.000 ventas para todas las pruebas.
const ventasTiempo = generarVentas(10000);

const ciudadTiempo = "Medellín";
const fechaTiempo = ventasTiempo[0].fecha;

// Medir cada función cinco veces y calcular la mediana.
function medirTiempo(nombre, funcion) {
  const tiempos = [];

  for (let i = 0; i < 5; i++) {
    const inicio = performance.now();

    funcion();

    const fin = performance.now();

    tiempos.push(fin - inicio);
  }

  tiempos.sort((a, b) => a - b);

  return {
    funcion: nombre,
    tiempoMedianaMs: Number(tiempos[2].toFixed(4))
  };
}

// valorVenta se ejecuta una vez por cada venta.
const resultadosTiempo = [
  medirTiempo("valorVenta (10.000 llamadas)", () => {
    for (const venta of ventasTiempo) {
      valorVenta(venta);
    }
  }),

  medirTiempo("totalVendido", () => totalVendido(ventasTiempo)),

  medirTiempo("totalUnidades", () => totalUnidades(ventasTiempo)),

  medirTiempo("ventaMayorValor", () => ventaMayorValor(ventasTiempo)),

  medirTiempo("ventasDeCiudad", () =>
    ventasDeCiudad(ventasTiempo, ciudadTiempo)
  ),

  medirTiempo("promedioPorVenta", () => promedioPorVenta(ventasTiempo)),

  medirTiempo("totalVendidoM", () => totalVendidoM(ventasTiempo)),

  medirTiempo("unidadesVendidasM", () => unidadesVendidasM(ventasTiempo)),

  medirTiempo("ventasPorCiudadM", () =>
    ventasPorCiudadM(ventasTiempo, ciudadTiempo)
  ),

  medirTiempo("totalPorCiudad", () => totalPorCiudad(ventasTiempo)),

  medirTiempo("unidadesPorProducto", () =>
    unidadesPorProducto(ventasTiempo)
  ),

  medirTiempo("topProductosPorValor", () =>
    topProductosPorValor(ventasTiempo, 3)
  ),

  medirTiempo("ventasDelDia", () =>
    ventasDelDia(ventasTiempo, fechaTiempo)
  ),

  medirTiempo("clientesRecurrentes", () =>
    clientesRecurrentes(ventasTiempo)
  ),

  medirTiempo("clientesRecurrentesOptimizado", () =>
    clientesRecurrentesOptimizado(ventasTiempo)
  ),

  medirTiempo("totalCiudadCadena", () =>
    totalCiudadCadena(ventasTiempo, ciudadTiempo)
  ),

  medirTiempo("totalCiudadUnaPasada", () =>
    totalCiudadUnaPasada(ventasTiempo, ciudadTiempo)
  )
];

console.log("\n==============================================");
console.log("       MEDICIÓN DE TIEMPO - 10.000 VENTAS");
console.log("==============================================");

console.table(resultadosTiempo);
