const ventasDiarias = require("./ventas-diarias");

const {
  mejorSemanaBruta,
  mejorSemana
} = require("./analitica");

function compararSemanas(dias, k, nombre) {
  console.log("\n==================================");
  console.log(nombre);
  console.log("Cantidad de días:", dias.length);
  console.log("Tamaño de ventana:", k);
  console.log("==================================");

  console.time("Fuerza bruta");
  const resultadoBruto = mejorSemanaBruta(dias, k);
  console.timeEnd("Fuerza bruta");

  console.time("Ventana deslizante");
  const resultadoOptimizado = mejorSemana(dias, k);
  console.timeEnd("Ventana deslizante");

  console.log("Resultado fuerza bruta:", resultadoBruto);
  console.log("Resultado ventana deslizante:", resultadoOptimizado);

  const coinciden =
    JSON.stringify(resultadoBruto) ===
    JSON.stringify(resultadoOptimizado);

  console.log("¿Los resultados coinciden?", coinciden);

  return coinciden;
}

// Prueba 1: datos reales del ejercicio académico.
compararSemanas(ventasDiarias, 7, "VENTAS DE SEPTIEMBRE");

// Prueba 2: generar 100.000 días aleatorios.
const ventasGeneradas = Array.from(
  { length: 100000 },
  () => Math.floor(Math.random() * 900) + 100
);

compararSemanas(ventasGeneradas, 7, "100.000 DÍAS GENERADOS");

// Prueba 3: k mayor que la cantidad de días.
console.log("\nPrueba con k mayor que el arreglo:");
console.log(mejorSemana([100, 200, 300], 5));
