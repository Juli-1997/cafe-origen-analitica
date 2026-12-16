const catalogo = require("./catalogo");
const { parMasCercano } = require("./analitica");

const presupuestos = [100000, 140000, 40000];

for (const presupuesto of presupuestos) {
  console.log("\n==================================");
  console.log("Presupuesto:", presupuesto);

  const resultado = parMasCercano(catalogo, presupuesto);

  if (resultado === null) {
    console.log("No existe una combinación posible.");
  } else {
    const total = resultado[0].precio + resultado[1].precio;

    console.log("Producto 1:", resultado[0].nombre);
    console.log("Producto 2:", resultado[1].nombre);
    console.log("Total:", total);
    console.log("¿Respeta el presupuesto?", total <= presupuesto);
  }
}
