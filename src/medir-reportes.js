
const { spawnSync } = require("node:child_process");
const { performance } = require("node:perf_hooks");

const tamanos = [10000, 100000];

const versiones = [
  {
    nombre: "Reporte v0.1",
    archivo: "src/reporte-v01.js"
  },
  {
    nombre: "Reporte v1.0",
    archivo: "src/reporte.js"
  }
];

// Ejecuta un reporte cinco veces y calcula la mediana.
function medir(archivo, cantidad) {
  const tiempos = [];

  for (let i = 0; i < 5; i++) {
    const inicio = performance.now();

    const resultado = spawnSync(
      process.execPath,
      [archivo, String(cantidad)],
      { stdio: "ignore" }
    );

    const fin = performance.now();

    if (resultado.status !== 0) {
      throw new Error(`Error al ejecutar ${archivo}`);
    }

    tiempos.push(fin - inicio);
  }

  tiempos.sort((a, b) => a - b);

  return Number(tiempos[2].toFixed(2));
}

// Comparación de las dos versiones.
console.log("========================================");
console.log("    COMPARACIÓN DE REPORTES v0.1 y v1.0");
console.log("========================================");

for (const cantidad of tamanos) {
  console.log(`\nCantidad de ventas: ${cantidad}`);
  console.log("----------------------------------------");

  for (const version of versiones) {
    const tiempo = medir(version.archivo, cantidad);

    console.log(`${version.nombre}: ${tiempo} ms`);
  }
}
