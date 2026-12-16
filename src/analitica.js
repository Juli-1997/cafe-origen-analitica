/**
 * Motor de analítica de Café Origen v0.1 (Plantilla Base)
 *
 * Instrucciones:
 * - Implementa el cuerpo de cada función siguiendo su descripción.
 * - Apóyate en los archivos de la carpeta `patrones/` para ver ejemplos de cada técnica.
 * - Recuerda NO modificar (mutar) el arreglo `ventas` original.
 */

/**
 * Calcula el valor total de una venta individual (cantidad * precio).
 * @param {Object} venta - Objeto que representa una venta.
 * @returns {number} Valor monetario de la venta.
 */
function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

// ============================================================================
// MINIRRETO 2: Indicadores básicos con ciclos manuales (for ... of)
// Requisito: Resolver usando un ciclo `for ... of` (sin .reduce, .filter, .map)
// Guía recomendada: patrones/01-contadores-y-acumuladores.js y 02-extremos-maximo-minimo.js
// ============================================================================

/**
 * Suma el valor total (cantidad * precio) de todas las ventas válidas (cantidad > 0).
 * Patrón sugerido: Acumulador con filtro manual.
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {number} Dinero total vendido.
 */
function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }
  return total;
}

/**
 * Suma todas las unidades vendidas en las órdenes válidas (cantidad > 0).
 * Patrón sugerido: Acumulador.
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {number} Total de unidades vendidas.
 */
function totalUnidades(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      unidades += venta.cantidad;
    }
  }
  return unidades;
}

/**
 * Devuelve el objeto completo de la venta con mayor valor total (cantidad * precio).
 * Patrón sugerido: Búsqueda de extremo (máximo).
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Object|null} El objeto de la venta más alta.
 */
function ventaMayorValor(ventas) {
   let mayor = null;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
        mayor = venta;
      }
    }
  }
  return mayor;
}

/**
 * Devuelve un nuevo arreglo con las ventas válidas de una ciudad específica,
 * sin importar diferencias de mayúsculas/minúsculas (ej. "Medellín" vs "medellín").
 * Patrón sugerido: Filtro manual con normalización de texto (.trim().toLowerCase()).
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @param {string} ciudad - Nombre de la ciudad a buscar.
 * @returns {Array} Nuevo arreglo con las ventas de esa ciudad.
 */
function ventasDeCiudad(ventas, ciudad) {
    let total = 0;

  for (const venta of ventas) {
    if (
      venta.cantidad > 0 &&
      venta.ciudad.trim().toLowerCase() === ciudad.trim().toLowerCase()
    ) {
      total += valorVenta(venta);
    }
  }
  return total;
}

/**
 * Calcula el promedio de dinero por venta, dividiendo el total vendido
 * únicamente entre la cantidad de ventas válidas (cantidad > 0).
 * Patrón sugerido: Acumulador + Contador combinados.
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {number} Promedio por venta válida.
 */
function promedioPorVenta(ventas) {
  let total = 0;
  let contador = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      contador++;
    }
  }
  if (contador === 0) {
    return 0;
  }
  return total / contador;
}

// ============================================================================
// MINIRRETO 3: Métodos de arreglo (.filter, .map, .reduce, .sort) y Top K
// Requisito: Resolver usando métodos de arreglos sin mutar el arreglo original.
// Guía recomendada: patrones/03-filter-map-reduce.js, 04-objetos-como-diccionarios.js
//                   y 05-ordenar-inmutable-y-top-k.js
// ============================================================================

/**
* Calcula el total vendido usando métodos de arreglos. 
* Método sugerido: .filter()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Array} Ventas con cantidad > 0.
 */

function totalVendidoM(ventas) {
  return ventas
    .filter(venta => venta.cantidad > 0)
    .map(venta => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

/**
 * Calcula las unidades vendidas usando métodos de arreglos.
 * Método sugerido: .filter() seguido de .map()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Array} Arreglo de objetos resumidos.
 */

function unidadesVendidasM(ventas) {
  return ventas
    .filter(venta => venta.cantidad > 0)
    .map(venta => venta.cantidad)
    .reduce((total, cantidad) => total + cantidad, 0);
}

/**
 * Agrupa y suma el valor total vendido por cada ciudad normalizada en minúsculas.
 * Ejemplo de salida: { medellín: 356000, bogotá: 276000, ... }
 * Patrón sugerido: Objeto como diccionario con .reduce()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Object} Diccionario { [ciudadNormalizada]: totalVendido }.
 */

function ventasPorCiudadM(ventas, ciudad) {
  return ventas
    .filter(venta =>
      venta.cantidad > 0 &&
      venta.ciudad.trim().toLowerCase() === ciudad.trim().toLowerCase()
    )
    .map(venta => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

/**
 * Agrupa el dinero vendido por cada ciudad.
 * Normaliza los nombres para evitar grupos duplicados.
 */
function totalPorCiudad(ventas) {
  return ventas.reduce((totales, venta) => {
    if (venta.cantidad > 0) {
      const ciudad = venta.ciudad.trim().toLowerCase();

      if (ciudad === "medellín") {
        var nombre = "Medellín";
      } else if (ciudad === "bogotá") {
        var nombre = "Bogotá";
      } else if (ciudad === "cali") {
        var nombre = "Cali";
      } else if (ciudad === "pereira") {
        var nombre = "Pereira";
      }
      if (totales[nombre] === undefined) {
        totales[nombre] = 0;
      }
      totales[nombre] += valorVenta(venta);
    }
    return totales;
  }, {});
}

/**
 * Agrupa y suma el total de unidades vendidas por cada producto.
 * Ejemplo de salida: { "Origen Huila 500 g": 7, "Origen Nariño 250 g": 6, ... }
 * Patrón sugerido: Objeto como diccionario con .reduce()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Object} Diccionario { [producto]: totalUnidades }.
 */

function unidadesPorProducto(ventas) {
  return ventas.reduce((totales, venta) => {
    if (venta.cantidad > 0) {
      const producto = venta.producto;
      if (totales[producto] === undefined) {
        totales[producto] = 0;
      }
      totales[producto] += venta.cantidad;
    }
    return totales;
  }, {});
}

/**
 * Devuelve un arreglo con los nombres de los `k` productos que más dinero generaron,
 * ordenados de mayor a menor valor vendido.
 * Ejemplo con k = 3: [ "Origen Huila 500 g", "Origen Sierra 500 g", "Prensa francesa" ]
 * Patrón sugerido: Diccionario con .reduce() -> Object.entries() -> .sort() -> .slice(0, k) -> .map()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @param {number} k - Cantidad de productos a incluir en el ranking.
 * @returns {Array<string>} Nombres de los k productos con mayor valor vendido.
 */

function topProductosPorValor(ventas, k) {
  const totales = ventas.reduce((acumulador, venta) => {
    if (venta.cantidad > 0) {
      const producto = venta.producto;

      if (acumulador[producto] === undefined) {
        acumulador[producto] = 0;
      }
      acumulador[producto] += valorVenta(venta);
    }
    return acumulador;
  }, {});

  const ranking = [...Object.entries(totales)];
  ranking.sort((a, b) => b[1] - a[1]);

  return ranking.slice(0, k).map(([producto, valor]) => ({
    producto,
    valor
  }));
}


//Esta función recibe el arreglo de ventas y una fecha, y devuelve únicamente las ventas de ese día.
function ventasDelDia(ventas, fecha) {
  return ventas.filter(venta => venta.fecha === fecha);
}


/**
 * Busca los clientes que realizaron más de una compra.
 * @param {Array} ventas - Arreglo de ventas.
 * @returns {Array} Clientes recurrentes sin repetir.
 */
function clientesRecurrentes(ventas) {
  const recurrentes = [];

  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }

  return recurrentes;
}

/**
 * Busca clientes que realizaron más de una compra.
 * Versión optimizada utilizando Set.
 * @param {Array} ventas - Arreglo de ventas.
 * @returns {Array} Clientes recurrentes sin repetir.
 */
function clientesRecurrentesOptimizado(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}


/**
 * Calcula el total vendido en una ciudad usando métodos de arreglos.
 * @param {Array} ventas
 * @param {string} ciudad
 * @returns {number}
 */
function totalCiudadCadena(ventas, ciudad) {
  const ciudadNormalizada = ciudad.trim().toLowerCase();

  return ventas
    .map(venta => ({
      ...venta,
      ciudad: venta.ciudad.trim().toLowerCase()
    }))
    .filter(venta =>
      venta.cantidad > 0 &&
      venta.ciudad === ciudadNormalizada
    )
    .map(venta => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}


/**
 * Calcula el total vendido en una ciudad usando un solo recorrido.
 * @param {Array} ventas
 * @param {string} ciudad
 * @returns {number}
 */
function totalCiudadUnaPasada(ventas, ciudad) {
  let total = 0;
  const ciudadNormalizada = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    if (
      venta.cantidad > 0 &&
      venta.ciudad.trim().toLowerCase() === ciudadNormalizada
    ) {
      total += valorVenta(venta);
    }
  }

  return total;
}


// Día 3: versión optimizada utilizando Set
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

// Día 3: contar las compras de cada cliente utilizando Map
function comprasPorCliente(ventas) {
  const compras = new Map();

  for (const venta of ventas) {
    const cliente = venta.cliente;

    if (compras.has(cliente)) {
      compras.set(cliente, compras.get(cliente) + 1);
    } else {
      compras.set(cliente, 1);
    }
  }

  return compras;
}

// Obtener los clientes recurrentes a partir del Map
function clientesRecurrentesMap(ventas) {
  const compras = comprasPorCliente(ventas);
  const recurrentes = [];

  for (const [cliente, cantidad] of compras) {
    if (cantidad > 1) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes;
}


/**
 * Día 3: buscar combinación de regalo por fuerza bruta.
 * Prueba todos los pares posibles del catálogo.
 */
function comboRegalo(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      const suma = catalogo[i].precio + catalogo[j].precio;

      if (suma === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }

  return null;
}

/**
 * Día 3: buscar combinación de regalo utilizando Map.
 * Recorre el catálogo una sola vez.
 */
function comboRegaloOptimizado(catalogo, valor) {
  const preciosVistos = new Map();

  for (const producto of catalogo) {
    const complemento = valor - producto.precio;

    if (preciosVistos.has(complemento)) {
      return [preciosVistos.get(complemento), producto];
    }

    preciosVistos.set(producto.precio, producto);
  }

  return null;
}

/**
 * Día 3: encontrar el producto estrella de cada ciudad.
 * En caso de empate, se conserva el primero encontrado.
 */
function productoEstrellaPorCiudad(ventas) {
  const frecuencias = new Map();

  // Primer recorrido: contar los productos por ciudad.
  for (const venta of ventas) {
    const ciudad = venta.ciudad;
    const producto = venta.producto;

    if (!frecuencias.has(ciudad)) {
      frecuencias.set(ciudad, new Map());
    }

    const productosCiudad = frecuencias.get(ciudad);

    productosCiudad.set(
      producto,
      (productosCiudad.get(producto) || 0) + 1
    );
  }

  // Segundo recorrido: encontrar el producto más frecuente.
  const resultado = new Map();

  for (const [ciudad, productos] of frecuencias) {
    let productoEstrella = null;
    let mayorFrecuencia = 0;

    for (const [producto, cantidad] of productos) {
      if (cantidad > mayorFrecuencia) {
        mayorFrecuencia = cantidad;
        productoEstrella = producto;
      }
    }

    resultado.set(ciudad, {
      producto: productoEstrella,
      cantidad: mayorFrecuencia
    });
  }

  return resultado;
}

/**
 * Día 3: encontrar el primer cliente que compró una sola vez.
 * Se utilizan dos recorridos y un Map.
 */
function primerClienteUnico(ventas) {
  const frecuencias = new Map();

  // Primer recorrido: contar las compras de cada cliente.
  for (const venta of ventas) {
    const cliente = venta.cliente;

    frecuencias.set(
      cliente,
      (frecuencias.get(cliente) || 0) + 1
    );
  }

  // Segundo recorrido: encontrar el primer cliente con una compra.
  for (const venta of ventas) {
    if (frecuencias.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

/**
 * Rsto 11: encontrar la mejor semana por fuerza bruta.
 * Suma desde cero cada bloque de k días.
 */
function mejorSemanaBruta(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }

  let mejorTotal = 0;
  let mejorInicio = 0;

  for (let i = 0; i <= dias.length - k; i++) {
    let total = 0;

    for (let j = i; j < i + k; j++) {
      total += dias[j];
    }

    if (total > mejorTotal || i === 0) {
      mejorTotal = total;
      mejorInicio = i;
    }
  }

  return {
    total: mejorTotal,
    diaInicio: mejorInicio + 1
  };
}

/**
 * Encontrar la mejor semana utilizando ventana deslizante.
 * Calcula la primera ventana y después actualiza el total.
 */
function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }

  let totalActual = 0;

  // Calcular la primera ventana.
  for (let i = 0; i < k; i++) {
    totalActual += dias[i];
  }

  let mejorTotal = totalActual;
  let mejorInicio = 0;

  // Deslizar la ventana por el arreglo.
  for (let i = k; i < dias.length; i++) {
    totalActual += dias[i];
    totalActual -= dias[i - k];

    if (totalActual > mejorTotal) {
      mejorTotal = totalActual;
      mejorInicio = i - k + 1;
    }
  }

  return {
    total: mejorTotal,
    diaInicio: mejorInicio + 1
  };
}

/**
 * Encontrar dos productos con la suma más cercana
 * posible al presupuesto, sin superarlo.
 * Utiliza dos punteros sobre los precios ordenados.
 */
function parMasCercano(catalogo, presupuesto) {
  if (catalogo.length < 2) {
    return null;
  }

  // Copiar y ordenar por precio, de menor a mayor.
  const productosOrdenados = [...catalogo].sort(
    (a, b) => a.precio - b.precio
  );

  let izquierda = 0;
  let derecha = productosOrdenados.length - 1;

  let mejorPar = null;
  let mejorSuma = -1;

  while (izquierda < derecha) {
    const productoIzquierdo = productosOrdenados[izquierda];
    const productoDerecho = productosOrdenados[derecha];

    const suma = productoIzquierdo.precio + productoDerecho.precio;

    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [productoIzquierdo, productoDerecho];
      }

      // Buscamos una suma mayor.
      izquierda++;
    } else {
      // La suma supera el presupuesto: reducimos el precio mayor.
      derecha--;
    }
  }

  return mejorPar;
}


//Funciones

module.exports = {
  valorVenta,
  totalVendido,
  totalUnidades,
  ventaMayorValor,
  promedioPorVenta,
  ventasDeCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentes,
  clientesRecurrentesOptimizado,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  comboRegalo,
  comboRegaloOptimizado,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano
};


