
const { clientesRecurrentesOptimizado } = require("./analitica");

const { performance } = require("perf_hooks");

// Generar ventas de prueba
function generarVentas(cantidad) {
  const ventas = [];

  for (let i = 0; i < cantidad; i++) {
    ventas.push({
      cliente: "C" + (i % 10000),
      total: Math.floor(Math.random() * 100000) + 1000
    });
  }

  return ventas;
}

// Calentar la función antes de medir
clientesRecurrentesOptimizado(generarVentas(10000));

const cantidades = [100000, 1000000];

console.log("PRUEBAS CON GRANDES CANTIDADES DE VENTAS");
console.log("--------------------------------");

for (const cantidad of cantidades) {
  const ventas = generarVentas(cantidad);

  const tiempos = [];

  // Ejecutar cinco mediciones
  for (let i = 0; i < 5; i++) {
    const inicio = performance.now();

    const resultado = clientesRecurrentesOptimizado(ventas);

    const fin = performance.now();

    tiempos.push(fin - inicio);
  }

  const promedio =
    tiempos.reduce((a, b) => a + b, 0) / tiempos.length;

  console.log("Ventas:", cantidad);
  console.log("Clientes recurrentes:", clientesRecurrentesOptimizado(ventas).length);
  console.log("Tiempo promedio:", promedio.toFixed(4), "ms");
  console.log("--------------------------------");
}
