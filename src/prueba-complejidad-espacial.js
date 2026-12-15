
/**
 * Prueba de complejidad espacial.
 *
 * Compara dos formas de calcular el total vendido
 * en una ciudad:
 * 1. Usando map, filter y reduce.
 * 2. Usando un solo recorrido con for...of.
 */

const { generarVentas } = require("./generador");

const {
  totalCiudadCadena,
  totalCiudadUnaPasada
} = require("./analitica");

// Generar 10.000 ventas.
const ventas = generarVentas(10000);

// Ciudad que vamos a analizar.
const ciudad = "Medellín";

// Ejecutar la versión con métodos encadenados.
const resultadoCadena = totalCiudadCadena(ventas, ciudad);

// Ejecutar la versión de un solo recorrido.
const resultadoUnaPasada = totalCiudadUnaPasada(ventas, ciudad);

// Mostrar resultados.
console.log("===== PRUEBA DE COMPLEJIDAD ESPACIAL =====");

console.log("Cantidad de ventas:", ventas.length);
console.log("Ciudad analizada:", ciudad);

console.log("\n--- Versión con map, filter y reduce ---");
console.log("Total vendido:", resultadoCadena);
console.log("Recorridos: 4");
console.log("Arreglos intermedios: 3");
console.log("Complejidad espacial: O(n)");

console.log("\n--- Versión con un solo recorrido ---");
console.log("Total vendido:", resultadoUnaPasada);
console.log("Recorridos: 1");
console.log("Arreglos intermedios: 0");
console.log("Complejidad espacial: O(1)");

console.log("\n--- Comparación ---");

if (resultadoCadena === resultadoUnaPasada) {
  console.log("Correcto: ambas funciones producen el mismo resultado.");
} else {
  console.log("Error: los resultados son diferentes.");
}
