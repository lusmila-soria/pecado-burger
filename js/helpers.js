// Funciones pequeñas que se reutilizan en distintos módulos.
export function formatoPrecio(numero) {
  return "$" + numero.toLocaleString("es-AR");
}

// Espera a que el usuario deje de escribir antes de ejecutar la búsqueda.
export function debounce(funcion, demora = 300) {
  let temporizador;
  return (...argumentos) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcion(...argumentos), demora);
  };
}

export const STORAGE = {
  CARRITO: "pecado_carrito",
  FAVORITOS: "pecado_favoritos",
  TEMA: "pecado_tema"
};

// La lectura y escritura pueden fallar si el navegador bloquea el almacenamiento.
export function leerStorage(clave, valorPorDefecto = null) {
  try {
    return localStorage.getItem(clave) ?? valorPorDefecto;
  } catch (error) {
    console.error(`No se pudo leer ${clave} de localStorage:`, error);
    return valorPorDefecto;
  }
}

export function guardarStorage(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch (error) {
    console.error(`No se pudo guardar ${clave} en localStorage:`, error);
    return false;
  }
}
