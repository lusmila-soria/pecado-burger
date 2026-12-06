import { productos } from "./datos.js";
import { debounce } from "./helpers.js";
import {
  carrito, cargarCarrito, agregarAlCarrito, aumentarCantidad,
  disminuirCantidad, eliminarDelCarrito, vaciarCarrito
} from "./carrito.js";
import { favoritos, cargarFavoritos, toggleFavorito } from "./favoritos.js";
import { filtrarProductos, obtenerProducto, cargarCategorias } from "./productos.js";
import { renderProductos, renderCarrito, mostrarToast, aplicarTema, cargarTema } from "./ui.js";
import { configurarFormulario } from "./formulario.js";

// Referencias a los elementos de la página.
const $ = (selector) => document.querySelector(selector);
const elementos = {
  contenedorProductos: $("#contenedorProductos"),
  sinResultados: $("#sinResultados"),
  filtroCategoria: $("#filtroCategoria"),
  busquedaTexto: $("#busquedaTexto"),
  soloFavoritos: $("#soloFavoritos"),
  listaCarrito: $("#listaCarrito"),
  totalCarrito: $("#totalCarrito"),
  contadorCarrito: $("#contadorCarrito"),
  contadorFavoritos: $("#contadorFavoritos"),
  btnFavoritos: $("#btnFavoritos"),
  btnTema: $("#btnTema"),
  btnVaciar: $("#btnVaciar"),
  btnFinalizar: $("#btnFinalizar"),
  carritoOffcanvas: $("#carritoOffcanvas"),
  checkoutModal: $("#checkoutModal")
};

const camposFormulario = {
  inputNombre: $("#inputNombre"),
  inputTelefono: $("#inputTelefono"),
  inputDireccion: $("#inputDireccion"),
  selectPago: $("#selectPago"),
  entregaDomicilio: $("#entregaDomicilio"),
  radiosEntrega: document.querySelectorAll('input[name="entrega"]'),
  campoDireccion: $("#campoDireccion")
};

function actualizarCatalogo() {
  const lista = filtrarProductos({
    categoria: elementos.filtroCategoria.value,
    texto: elementos.busquedaTexto.value,
    soloFavoritos: elementos.soloFavoritos.checked,
    favoritos
  });
  renderProductos(lista, favoritos, elementos.contenedorProductos, elementos.sinResultados);
}

function actualizarCarrito() {
  renderCarrito(carrito, { ...elementos, favoritos });
}

function inicializarEventos() {
  elementos.contenedorProductos.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-action]");
    if (!boton) return;
    const producto = obtenerProducto(boton.dataset.id);
    if (!producto) return;

    if (boton.dataset.action === "agregar") {
      agregarAlCarrito(producto);
      actualizarCarrito();
      mostrarToast(`<strong>${producto.nombre}</strong> agregado al pedido.`);
    }
    if (boton.dataset.action === "favorito") {
      const agregado = toggleFavorito(producto.id);
      actualizarCatalogo();
      actualizarCarrito();
      mostrarToast(`<strong>${producto.nombre}</strong> ${agregado ? "agregado a" : "quitado de"} favoritos.`, agregado ? "exito" : "error");
    }
  });

  elementos.listaCarrito.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-action]");
    if (!boton) return;
    const id = boton.dataset.id;
    if (boton.dataset.action === "aumentar") aumentarCantidad(id);
    if (boton.dataset.action === "disminuir") disminuirCantidad(id);
    if (boton.dataset.action === "eliminar") {
      eliminarDelCarrito(id);
      mostrarToast("Producto eliminado del pedido.", "error");
    }
    actualizarCarrito();
  });

  elementos.filtroCategoria.addEventListener("change", actualizarCatalogo);
  elementos.soloFavoritos.addEventListener("change", actualizarCatalogo);
  elementos.busquedaTexto.addEventListener("input", debounce(actualizarCatalogo, 300));

  elementos.btnFavoritos.addEventListener("click", () => {
    elementos.soloFavoritos.checked = !elementos.soloFavoritos.checked;
    actualizarCatalogo();
    $("#catalogo").scrollIntoView({ behavior: "smooth" });
  });

  elementos.btnTema.addEventListener("click", () => {
    const temaActual = document.documentElement.getAttribute("data-bs-theme");
    aplicarTema(temaActual === "dark" ? "light" : "dark", elementos.btnTema);
  });

  elementos.btnVaciar.addEventListener("click", () => {
    if (carrito.length === 0) return;
    vaciarCarrito();
    actualizarCarrito();
    mostrarToast("Pedido vaciado.", "error");
  });

  elementos.btnFinalizar.addEventListener("click", () => {
    if (carrito.length === 0) {
      mostrarToast("El pedido está vacío.", "error");
      return;
    }
    bootstrap.Offcanvas.getOrCreateInstance(elementos.carritoOffcanvas).hide();
    bootstrap.Modal.getOrCreateInstance(elementos.checkoutModal).show();
  });
}

function iniciarAplicacion() {
  cargarCarrito();
  cargarFavoritos();
  cargarTema(elementos.btnTema);
  cargarCategorias(elementos.filtroCategoria);
  actualizarCatalogo();
  actualizarCarrito();
  inicializarEventos();
  configurarFormulario($("#formCheckout"), camposFormulario, () => {
    vaciarCarrito();
    actualizarCarrito();
  });
}

iniciarAplicacion();
