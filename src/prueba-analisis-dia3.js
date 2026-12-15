const ventas = require("./datos");

const {
  productoEstrellaPorCiudad,
  primerClienteUnico,
  comboRegalo,
  comboRegaloOptimizado
} = require("./analitica");

console.log("==================================");
console.log(" PRODUCTO ESTRELLA POR CIUDAD");
console.log("==================================");

const productosEstrella = productoEstrellaPorCiudad(ventas);

for (const [ciudad, resultado] of productosEstrella) {
  console.log(
    ciudad,
    "->",
    resultado.producto,
    "| Apariciones:",
    resultado.cantidad
  );
}

console.log("\n==================================");
console.log(" PRIMER CLIENTE QUE COMPRÓ UNA VEZ");
console.log("==================================");

console.log("Cliente:", primerClienteUnico(ventas));


console.log("\n==================================");
console.log(" PRUEBAS DE CASOS BORDE");
console.log("==================================");

// 1. Catálogo vacío
console.log("\nCatálogo vacío:");
console.log(comboRegalo([], 87000));
console.log(comboRegaloOptimizado([], 87000));

// 2. Ventas vacías
console.log("\nVentas vacías:");
console.log(productoEstrellaPorCiudad(new Map()));
console.log(primerClienteUnico([]));

// 3. Empate entre productos de una ciudad
const ventasEmpate = [
  { cliente: "C01", producto: "Café A", ciudad: "Medellín" },
  { cliente: "C02", producto: "Café B", ciudad: "Medellín" },
  { cliente: "C03", producto: "Café A", ciudad: "Medellín" },
  { cliente: "C04", producto: "Café B", ciudad: "Medellín" }
];

console.log("\nEmpate entre productos:");
console.log(productoEstrellaPorCiudad(ventasEmpate));

