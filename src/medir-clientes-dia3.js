
const { generarVentas } = require("./generador");

const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap
} = require("./analitica");

// Medir el tiempo de una función.
function medirTiempo(nombre, funcion) {
  console.time(nombre);
  funcion();
  console.timeEnd(nombre);
}

const tamanos = [1000, 10000, 100000];

console.log("========================================");
console.log(" RENDIMIENTO DE CLIENTES RECURRENTES");
console.log("========================================");

for (const n of tamanos) {
  const ventas = generarVentas(n);

  console.log("\nCantidad de ventas:", n);

  // La versión original se mide solo hasta 10.000 ventas.
  if (n <= 10000) {
    medirTiempo(`Original - ${n} ventas`, () => {
      clientesRecurrentes(ventas);
    });
  } else {
    console.log("Original: no se mide con 100.000 ventas por su costo cuadrático.");
  }

  // Versión con Set.
  medirTiempo(`Set - ${n} ventas`, () => {
    clientesRecurrentesSet(ventas);
  });

  // Versión con Map.
  medirTiempo(`Map - ${n} ventas`, () => {
    clientesRecurrentesMap(ventas);
  });
}

console.log("\n========================================");
console.log(" FIN DE LAS MEDICIONES");
console.log("========================================");
