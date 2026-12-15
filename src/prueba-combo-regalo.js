
const catalogo = require("./catalogo");

const {
  comboRegalo,
  comboRegaloOptimizado
} = require("./analitica");

const valores = [87000, 61000, 50000];

for (const valor of valores) {
  console.log("\nValor de la tarjeta:", valor);

  console.log(
    "Fuerza bruta:",
    comboRegalo(catalogo, valor)
  );

  console.log(
    "Optimizado con Map:",
    comboRegaloOptimizado(catalogo, valor)
  );
}
