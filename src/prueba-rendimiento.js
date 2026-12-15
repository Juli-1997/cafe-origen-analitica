const {clientesRecurrentes, clientesRecurrentesOptimizado} = require("./analitica");

// Cantidades de ventas que vamos a probar
const cantidades = [1000, 2000, 4000, 8000, 16000];

// Generar ventas de prueba
function generarVentas(cantidad) {
  const ventas = [];

  for (let i = 0; i < cantidad; i++) {
    ventas.push({
      cliente: "C" + (i % 100),
      total: Math.floor(Math.random() * 100000) + 1000
    });
  }

  return ventas;
}

console.log("COMPARACIÓN DE RENDIMIENTO");
console.log("--------------------------------");

for (const cantidad of cantidades) {
  const ventas = generarVentas(cantidad);

  // Medir algoritmo original
  const inicioOriginal = performance.now();
  clientesRecurrentes(ventas);
  const finOriginal = performance.now();

  const tiempoOriginal = finOriginal - inicioOriginal;

  // Medir algoritmo optimizado
  const inicioOptimizado = performance.now();
  clientesRecurrentesOptimizado(ventas);
  const finOptimizado = performance.now();

  const tiempoOptimizado = finOptimizado - inicioOptimizado;

  console.log("Ventas:", cantidad);
  console.log("Original:", tiempoOriginal.toFixed(4), "ms");
  console.log("Optimizado:", tiempoOptimizado.toFixed(4), "ms");
  console.log("--------------------------------");
}
