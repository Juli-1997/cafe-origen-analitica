const datos = require("./datos");
const { generarVentas } = require("./generador");
const catalogo = require("./catalogo");
const ventasDiarias = require("./ventas-diarias");
const analitica = require("./analitica");

// Permitir ejecutar el reporte con datos generados.
// Ejemplo: node src/reporte.js 100000
const cantidad = Number(process.argv[2]);

const ventas =
  Number.isInteger(cantidad) && cantidad > 0
    ? generarVentas(cantidad)
    : datos;

// Presupuesto y valores de los ejercicios.
const presupuestoRegalo = 87000;
const presupuestoPar = 100000;

// Formato de pesos colombianos.
function formatoPesos(valor) {
  return "$ " + valor.toLocaleString("es-CO");
}

console.log("========================================");
console.log("       CAFÉ ORIGEN - REPORTE v1.0");
console.log("========================================");
console.log(`Cantidad de ventas analizadas: ${ventas.length}`);

// 1. RESUMEN GENERAL
console.log("\n1. RESUMEN GENERAL");
console.log("----------------------------------------");

console.log(`Total vendido: ${formatoPesos(analitica.totalVendido(ventas))}`);
console.log(`Unidades vendidas: ${analitica.totalUnidades(ventas)}`);
console.log(`Ticket promedio: ${formatoPesos(analitica.promedioPorVenta(ventas))}`);

// 2. VENTAS POR CIUDAD
console.log("\n2. VENTAS POR CIUDAD");
console.log("----------------------------------------");

const ciudades = analitica.totalPorCiudad(ventas);

console.table(
  Object.entries(ciudades).map(([ciudad, valor]) => ({
    Ciudad: ciudad,
    "Total vendido": formatoPesos(valor)
  }))
);

// 3. UNIDADES POR PRODUCTO
console.log("\n3. UNIDADES POR PRODUCTO");
console.log("----------------------------------------");

const productos = analitica.unidadesPorProducto(ventas);

console.table(
  Object.entries(productos).map(([producto, cantidad]) => ({
    Producto: producto,
    "Unidades vendidas": cantidad
  }))
);

// 4. TOP 3 PRODUCTOS POR VALOR
console.log("\n4. TOP 3 PRODUCTOS POR VALOR");
console.log("----------------------------------------");

const topProductos = analitica.topProductosPorValor(ventas, 3);

console.table(
  topProductos.map((producto, indice) => ({
    Puesto: indice + 1,
    Producto: producto.producto,
    "Valor generado": formatoPesos(producto.valor)
  }))
);

// 5. RESUMEN DE UN DÍA CON VENTAS
console.log("\n5. RESUMEN DE UN DÍA CON VENTAS");
console.log("----------------------------------------");

const fechaConVentas = "2026-09-01";
const ventasDia = analitica.ventasDelDia(ventas, fechaConVentas);

console.log(`Fecha: ${fechaConVentas}`);
console.log(`Número de registros: ${ventasDia.length}`);
console.log(`Total vendido: ${formatoPesos(analitica.totalVendido(ventasDia))}`);
console.log(`Unidades vendidas: ${analitica.totalUnidades(ventasDia)}`);

// 6. RESUMEN DE UN DÍA SIN VENTAS
console.log("\n6. RESUMEN DE UN DÍA SIN VENTAS");
console.log("----------------------------------------");

const fechaSinVentas = "2026-09-07";
const ventasDiaVacio = analitica.ventasDelDia(ventas, fechaSinVentas);

console.log(`Fecha: ${fechaSinVentas}`);
console.log(`Número de registros: ${ventasDiaVacio.length}`);
console.log(`Total vendido: ${formatoPesos(analitica.totalVendido(ventasDiaVacio))}`);

// 7. CLIENTES RECURRENTES
console.log("\n7. CLIENTES RECURRENTES");
console.log("----------------------------------------");

const recurrentes = analitica.clientesRecurrentesMap(ventas);

console.log(`Clientes con más de una compra: ${recurrentes.length}`);

if (recurrentes.length > 0) {
  const limite = 10;

  console.log(recurrentes.slice(0, limite).join(", "));

  if (recurrentes.length > limite) {
    console.log(`... y ${recurrentes.length - limite} clientes más.`);
  }
} else {
  console.log("No hay clientes recurrentes.");
}

// 8. PRODUCTO ESTRELLA POR CIUDAD
console.log("\n8. PRODUCTO ESTRELLA POR CIUDAD");
console.log("----------------------------------------");

const estrellas = analitica.productoEstrellaPorCiudad(ventas);

const tablaEstrellas = [...estrellas.entries()].map(([ciudad, resultado]) => ({
  Ciudad: ciudad,
  "Producto estrella": resultado.producto,
  Apariciones: resultado.cantidad
}));

console.table(tablaEstrellas);

// 9. COMBINACIÓN PARA REGALO
console.log("\n9. COMBINACIÓN DE REGALO");
console.log("----------------------------------------");

const combo = analitica.comboRegaloOptimizado(
  catalogo,
  presupuestoRegalo
);

console.log(`Presupuesto: ${formatoPesos(presupuestoRegalo)}`);

if (combo) {
  console.log(`Producto 1: ${combo[0].nombre}`);
  console.log(`Producto 2: ${combo[1].nombre}`);
  console.log(`Total: ${formatoPesos(combo[0].precio + combo[1].precio)}`);
} else {
  console.log("No se encontró una combinación.");
}

// 10. CLIENTE PARA CUPÓN
console.log("\n10. CLIENTE PARA CUPÓN");
console.log("----------------------------------------");

const clienteUnico = analitica.primerClienteUnico(ventas);

if (clienteUnico) {
  console.log(`Primer cliente con una sola compra: ${clienteUnico}`);
  console.log("Se puede considerar para una promoción.");
} else {
  console.log("No se encontró un cliente con una sola compra.");
}

// 11. MEJOR SEMANA
console.log("\n11. MEJOR SEMANA DE VENTAS");
console.log("----------------------------------------");

const mejorSemana = analitica.mejorSemana(ventasDiarias, 7);

if (mejorSemana) {
  console.log(`Día de inicio: ${mejorSemana.diaInicio}`);
  console.log(`Día de finalización: ${mejorSemana.diaInicio + 6}`);
  console.log(`Total: ${formatoPesos(mejorSemana.total * 1000)}`);
} else {
  console.log("No fue posible calcular la mejor semana.");
}

// 12. COMBINACIÓN MÁS CERCANA AL PRESUPUESTO
console.log("\n12. COMBINACIÓN MÁS CERCANA AL PRESUPUESTO");
console.log("----------------------------------------");

const par = analitica.parMasCercano(catalogo, presupuestoPar);

console.log(`Presupuesto: ${formatoPesos(presupuestoPar)}`);

if (par) {
  const totalPar = par[0].precio + par[1].precio;

  console.log(`Producto 1: ${par[0].nombre}`);
  console.log(`Producto 2: ${par[1].nombre}`);
  console.log(`Total: ${formatoPesos(totalPar)}`);
  console.log(`Dinero restante: ${formatoPesos(presupuestoPar - totalPar)}`);
} else {
  console.log("No se encontró una combinación válida.");
}

console.log("\n========================================");
console.log("          FIN DEL REPORTE v1.0");
console.log("========================================");
