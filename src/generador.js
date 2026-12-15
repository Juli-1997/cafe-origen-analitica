
/**
 * Generador de ventas de Café Origen.
 *
 * Instrucciones:
 * - Genera un arreglo con n ventas.
 * - Utiliza productos, ciudades y precios definidos.
 * - Los valores se seleccionan aleatoriamente.
 * - Cada venta conserva la estructura de datos.js.
 */

// Productos disponibles y sus precios.
const productos = [
  { nombre: "Origen Huila 500 g", precio: 42000 },
  { nombre: "Origen Nariño 250 g", precio: 26000 },
  { nombre: "Prensa francesa", precio: 95000 },
  { nombre: "Origen Sierra 500 g", precio: 45000 },
  { nombre: "Molino manual", precio: 120000 }
];

// Ciudades disponibles.
const ciudades = [
  "Medellín",
  "Bogotá",
  "Cali",
  "Pereira"
];

// Función para generar las ventas.
function generarVentas(n) {

  let ventas = [];

  // Cantidad de clientes diferentes.
  const cantidadClientes = Math.max(1, Math.floor(n / 3));

  // Generar n ventas.
  for (let i = 1; i <= n; i++) {

    // Elegir un producto aleatorio.
    const indiceProducto = Math.floor(
      Math.random() * productos.length
    );

    const productoElegido = productos[indiceProducto];

    // Elegir una ciudad aleatoria.
    const indiceCiudad = Math.floor(
      Math.random() * ciudades.length
    );

    // Elegir un cliente aleatorio.
    const cliente = Math.floor(
      Math.random() * cantidadClientes
    ) + 1;

    // Generar una cantidad entre 1 y 5.
    const cantidad = Math.floor(
      Math.random() * 5
    ) + 1;

    // Crear el objeto de la venta.
    const venta = {
      id: i,
      fecha: "2026-09-01",
      cliente: "C" + String(cliente).padStart(2, "0"),
      producto: productoElegido.nombre,
      ciudad: ciudades[indiceCiudad],
      cantidad: cantidad,
      precio: productoElegido.precio
    };

    // Agregar la venta al arregl0.
    ventas.push(venta);
  }

  return ventas;
}

// Exportar la función.
module.exports = {
  generarVentas
};
