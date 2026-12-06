import { productos } from "./datos.js";

// Devuelve productos según categoría, texto escrito y favoritos seleccionados.
export function filtrarProductos({ categoria = "", texto = "", soloFavoritos = false, favoritos = new Set() }) {
  const busqueda = texto.trim().toLocaleLowerCase("es-AR");
  return productos.filter((producto) => {
    const coincideCategoria = !categoria || producto.categoria === categoria;
    const coincideTexto = !busqueda || `${producto.nombre} ${producto.descripcion} ${producto.categoria}`
      .toLocaleLowerCase("es-AR").includes(busqueda);
    const coincideFavorito = !soloFavoritos || favoritos.has(producto.id);
    return coincideCategoria && coincideTexto && coincideFavorito;
  });
}

export function obtenerProducto(id) {
  return productos.find((producto) => producto.id === Number(id));
}

export function cargarCategorias(select) {
  const categorias = [...new Set(productos.map((producto) => producto.categoria))];
  categorias.forEach((categoria) => {
    const opcion = document.createElement("option");
    opcion.value = categoria;
    opcion.textContent = categoria;
    select.appendChild(opcion);
  });
}
