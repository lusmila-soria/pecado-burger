import { mostrarToast } from "./ui.js";

const REGEX_TELEFONO = /^\+?[\d\s()-]{8,20}$/;

function mostrarError(campo, mensaje) {
  const error = campo.parentElement.querySelector(".mensaje-error");
  error.textContent = mensaje;
  error.classList.toggle("d-none", !mensaje);
  campo.classList.toggle("is-invalid", Boolean(mensaje));
  campo.classList.toggle("is-valid", !mensaje);
}

function validarFormulario(campos) {
  let formularioValido = true;
  const nombre = campos.inputNombre.value.trim();
  const telefono = campos.inputTelefono.value.trim();
  const direccion = campos.inputDireccion.value.trim();
  const esDomicilio = campos.entregaDomicilio.checked;

  if (nombre.length < 3) {
    mostrarError(campos.inputNombre, "Ingresá tu nombre y apellido (mínimo 3 caracteres).");
    formularioValido = false;
  } else mostrarError(campos.inputNombre, "");

  const cantidadDigitos = telefono.replace(/\D/g, "").length;
  if (!REGEX_TELEFONO.test(telefono) || cantidadDigitos < 8 || cantidadDigitos > 15) {
    mostrarError(campos.inputTelefono, "Ingresá un teléfono válido (entre 8 y 15 números).");
    formularioValido = false;
  } else mostrarError(campos.inputTelefono, "");

  if (esDomicilio && direccion.length < 5) {
    mostrarError(campos.inputDireccion, "Ingresá una dirección (mínimo 5 caracteres).");
    formularioValido = false;
  } else mostrarError(campos.inputDireccion, "");

  if (!campos.selectPago.value) {
    mostrarError(campos.selectPago, "Seleccioná un método de pago.");
    formularioValido = false;
  } else mostrarError(campos.selectPago, "");

  return formularioValido;
}

function limpiarErrores(formulario) {
  formulario.querySelectorAll(".mensaje-error").forEach((elemento) => {
    elemento.textContent = "";
    elemento.classList.add("d-none");
  });
  formulario.querySelectorAll(".is-invalid, .is-valid").forEach((campo) => {
    campo.classList.remove("is-invalid", "is-valid");
  });
}

export function configurarFormulario(formulario, campos, alConfirmar) {
  campos.radiosEntrega.forEach((radio) => {
    radio.addEventListener("change", () => {
      const esDomicilio = campos.entregaDomicilio.checked;
      campos.campoDireccion.style.display = esDomicilio ? "block" : "none";
      if (!esDomicilio) mostrarError(campos.inputDireccion, "");
    });
  });

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (!validarFormulario(campos)) {
      mostrarToast("Revisá los campos señalados antes de confirmar.", "error");
      return;
    }

    const boton = formulario.querySelector('button[type="submit"]');
    const nombre = campos.inputNombre.value.trim();
    boton.disabled = true;
    boton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Procesando pedido...';

    // Simula el tiempo de procesamiento de una confirmación de pedido.
    await new Promise((resolver) => setTimeout(resolver, 1200));
    alConfirmar();
    bootstrap.Modal.getOrCreateInstance(document.querySelector("#checkoutModal")).hide();
    formulario.reset();
    limpiarErrores(formulario);
    campos.campoDireccion.style.display = "none";
    boton.disabled = false;
    boton.innerHTML = '<i class="bi bi-check2-circle"></i> Confirmar pedido';
    mostrarToast(`¡Gracias ${nombre}! Tu pedido de Pecado Burger fue confirmado.`);
  });
}
