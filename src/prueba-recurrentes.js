const ventas = require("./datos");
const {clientesRecurrentes, clientesRecurrentesOptimizado} = require("./analitica");

console.log("CLIENTES RECURRENTES");

const resultado = clientesRecurrentes(ventas);

console.log(resultado);

console.log("TOTAL DE VENTAS:", ventas.length);

console.log("COMPRAS POR CLIENTE:");

const conteo = {};

for (const venta of ventas) {
  conteo[venta.cliente] = (conteo[venta.cliente] || 0) + 1;
}

console.log(conteo);

console.log("CLIENTES RECURRENTES OPTIMIZADOS");

const resultadoOptimizado = clientesRecurrentesOptimizado(ventas);

console.log(resultadoOptimizado);
