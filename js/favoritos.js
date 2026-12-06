import { STORAGE, guardarStorage, leerStorage } from "./helpers.js";

export let favoritos = new Set();

export function cargarFavoritos() {
  try {
    const datos = JSON.parse(leerStorage(STORAGE.FAVORITOS, "[]"));
    favoritos = new Set(Array.isArray(datos) ? datos : []);
  } catch (error) {
    console.error("No se pudieron interpretar los favoritos guardados:", error);
    favoritos = new Set();
  }
}

export function toggleFavorito(id) {
  if (favoritos.has(id)) favoritos.delete(id);
  else favoritos.add(id);
  guardarStorage(STORAGE.FAVORITOS, [...favoritos]);
  return favoritos.has(id);
}
