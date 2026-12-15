const ventasDia1 = require("./datos");
const { generarVentas } = require("./generador");

const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap
} = require("./analitica");

// Ordenar los resultados para poder compararlos.
function ordenarClientes(clientes) {
  return [...clientes].sort();
}

// Comparar las tres versiones.
function compararVersiones(ventas, nombrePrueba) {
  console.log("\n====================================");
  console.log(nombrePrueba);
  console.log("Cantidad de ventas:", ventas.length);
  console.log("====================================");

  const resultadoOriginal = ordenarClientes(
    clientesRecurrentes(ventas)
  );

  const resultadoSet = ordenarClientes(
    clientesRecurrentesSet(ventas)
  );

  const resultadoMap = ordenarClientes(
    clientesRecurrentesMap(ventas)
  );

  console.log("Clientes recurrentes:", resultadoOriginal);
  console.log(
    "Original y Set:",
    JSON.stringify(resultadoOriginal) === JSON.stringify(resultadoSet)
  );

  console.log(
    "Original y Map:",
    JSON.stringify(resultadoOriginal) === JSON.stringify(resultadoMap)
  );

  const correcto =
    JSON.stringify(resultadoOriginal) === JSON.stringify(resultadoSet) &&
    JSON.stringify(resultadoOriginal) === JSON.stringify(resultadoMap);

  console.log(
    correcto
      ? "RESULTADO: las tres versiones devuelven los mismos clientes."
      : "ERROR: los resultados son diferentes."
  );

  return correcto;
}

// PRUEBA 1: Datos originales del Día 1.
const pruebaDia1 = compararVersiones(
  ventasDia1,
  "PRUEBA CON DATOS DEL DÍA 1"
);

// PRUEBA 2: 5.000 ventas generadas.
const ventasGeneradas = generarVentas(5000);

const pruebaGenerada = compararVersiones(
  ventasGeneradas,
  "PRUEBA CON 5.000 VENTAS GENERADAS"
);

// Resultado general.
console.log("\n====================================");
console.log("RESUMEN DE LAS PRUEBAS");
console.log("====================================");
console.log("Datos del Día 1:", pruebaDia1 ? "CORRECTO" : "ERROR");
console.log("5.000 ventas:", pruebaGenerada ? "CORRECTO" : "ERROR");

if (pruebaDia1 && pruebaGenerada) {
  console.log("TODAS LAS PRUEBAS FUERON EXITOSAS.");
} else {
  console.log("HAY PRUEBAS QUE NECESITAN REVISIÓN.");
}
