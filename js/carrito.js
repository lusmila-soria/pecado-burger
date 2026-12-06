import { STORAGE, guardarStorage, leerStorage } from "./helpers.js";

// El carrito se carga desde el almacenamiento del navegador.
export let carrito = [];

export function cargarCarrito() {
  try {
    const datos = JSON.parse(leerStorage(STORAGE.CARRITO, "[]"));
    carrito = Array.isArray(datos) ? datos : [];
  } catch (error) {
    console.error("No se pudo interpretar el carrito guardado:", error);
    carrito = [];
  }
}

function persistirCarrito() {
  guardarStorage(STORAGE.CARRITO, carrito);
}

export function agregarAlCarrito(producto) {
  const item = carrito.find((actual) => actual.productoId === producto.id);
  if (item) item.cantidad++;
  else carrito.push({
    productoId: producto.id,
    nombre: producto.nombre,
    precioBase: producto.precio,
    cantidad: 1,
    imagen: producto.imagen
  });
  persistirCarrito();
}

export function aumentarCantidad(productoId) {
  const item = carrito.find((actual) => actual.productoId === Number(productoId));
  if (!item) return;
  item.cantidad++;
  persistirCarrito();
}

export function disminuirCantidad(productoId) {
  const item = carrito.find((actual) => actual.productoId === Number(productoId));
  if (!item) return;
  if (item.cantidad > 1) item.cantidad--;
  else carrito = carrito.filter((actual) => actual.productoId !== Number(productoId));
  persistirCarrito();
}

export function eliminarDelCarrito(productoId) {
  carrito = carrito.filter((actual) => actual.productoId !== Number(productoId));
  persistirCarrito();
}

export function vaciarCarrito() {
  carrito = [];
  persistirCarrito();
}
