import { formatoPrecio, STORAGE, leerStorage } from "./helpers.js";

export function renderProductos(lista, favoritos, contenedor, sinResultados) {
  contenedor.innerHTML = lista.map((producto) => {
    const esFavorito = favoritos.has(producto.id);
    const etiqueta = producto.etiqueta ? `<span class="etiqueta-card">${producto.etiqueta}</span>` : "";
    return `
      <div class="col-12 col-sm-6 col-lg-3">
        <div class="card card-producto h-100 shadow-sm position-relative">
          ${etiqueta}
          <img src="${producto.imagen}" alt="${producto.nombre}" class="card-img-top" loading="lazy" />
          <div class="card-body d-flex flex-column">
            <span class="badge text-bg-secondary mb-2 align-self-start">${producto.categoria}</span>
            <h5 class="card-title h6">${producto.nombre}</h5>
            <p class="card-text small text-muted flex-grow-1">${producto.descripcion}</p>
            <div class="d-flex justify-content-between align-items-center mt-2">
              <span class="card-precio">${formatoPrecio(producto.precio)}</span>
              <button class="btn btn-favorito border-0 fs-5 ${esFavorito ? "active" : ""}"
                data-action="favorito" data-id="${producto.id}" title="Favorito" aria-label="Favorito">
                <i class="bi ${esFavorito ? "bi-heart-fill" : "bi-heart"}"></i>
              </button>
            </div>
            <button class="btn btn-pecado w-100 mt-2" data-action="agregar" data-id="${producto.id}">
              <i class="bi bi-cart-plus"></i> Agregar
            </button>
          </div>
        </div>
      </div>`;
  }).join("");
  sinResultados.classList.toggle("d-none", lista.length > 0);
}

export function renderCarrito(carrito, elementos) {
  const { listaCarrito, totalCarrito, contadorCarrito, contadorFavoritos, favoritos } = elementos;
  if (carrito.length === 0) {
    listaCarrito.innerHTML = `<div class="carrito-vacio"><i class="bi bi-bag-x fs-1 d-block mb-2"></i>Tu pedido está vacío. ¡Agregá algo rico!</div>`;
  } else {
    listaCarrito.innerHTML = carrito.map((item) => `
      <div class="item-carrito d-flex gap-2 align-items-center">
        <img src="${item.imagen}" alt="${item.nombre}" />
        <div class="flex-grow-1">
          <div class="fw-semibold small">${item.nombre}</div>
          <div class="text-muted small">${formatoPrecio(item.precioBase)} c/u</div>
          <div class="cantidad-control mt-1">
            <button class="btn btn-sm btn-outline-secondary" data-action="disminuir" data-id="${item.productoId}" aria-label="Disminuir"><i class="bi bi-dash"></i></button>
            <span class="fw-bold px-1">${item.cantidad}</span>
            <button class="btn btn-sm btn-outline-secondary" data-action="aumentar" data-id="${item.productoId}" aria-label="Aumentar"><i class="bi bi-plus-lg"></i></button>
          </div>
        </div>
        <div class="text-end">
          <div class="fw-bold">${formatoPrecio(item.precioBase * item.cantidad)}</div>
          <button class="btn btn-sm btn-outline-danger mt-1" data-action="eliminar" data-id="${item.productoId}" title="Eliminar" aria-label="Eliminar"><i class="bi bi-trash"></i></button>
        </div>
      </div>`).join("");
  }
  const total = carrito.reduce((suma, item) => suma + item.precioBase * item.cantidad, 0);
  const cantidad = carrito.reduce((suma, item) => suma + item.cantidad, 0);
  totalCarrito.textContent = formatoPrecio(total);
  contadorCarrito.textContent = cantidad;
  contadorCarrito.classList.toggle("d-none", cantidad === 0);
  contadorFavoritos.textContent = favoritos.size;
  contadorFavoritos.classList.toggle("d-none", favoritos.size === 0);
}

export function mostrarToast(mensaje, tipo = "exito") {
  const contenedor = document.querySelector("#toastContainer");
  const elemento = document.createElement("div");
  elemento.className = `toast align-items-center text-bg-${tipo === "error" ? "danger" : "success"} border-0`;
  elemento.setAttribute("role", "alert");
  elemento.innerHTML = `<div class="d-flex"><div class="toast-body">${mensaje}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button></div>`;
  contenedor.appendChild(elemento);
  const toast = new bootstrap.Toast(elemento, { delay: 2500 });
  toast.show();
  elemento.addEventListener("hidden.bs.toast", () => elemento.remove());
}

export function aplicarTema(tema, botonTema, guardar = true) {
  document.documentElement.setAttribute("data-bs-theme", tema);
  botonTema.querySelector("i").className = tema === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  if (guardar) {
    try {
      localStorage.setItem(STORAGE.TEMA, tema);
    } catch (error) {
      console.error("No se pudo guardar la preferencia de tema:", error);
    }
  }
}

export function cargarTema(botonTema) {
  let temaGuardado = "light";
  try {
    temaGuardado = localStorage.getItem(STORAGE.TEMA) || "light";
  } catch (error) {
    console.error("No se pudo leer la preferencia de tema:", error);
  }
  aplicarTema(temaGuardado === "dark" ? "dark" : "light", botonTema, false);
}
