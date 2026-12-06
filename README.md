# Pecado Burger Online

Aplicación web de tipo catálogo con carrito desarrollada para el Proyecto Final de Laboratorio de Programación (2° año - Tecnicatura en Desarrollo de Software).

## Rubro
Gastronomía / Hamburguesería artesanal.

## Funcionalidades principales
- Catálogo de productos generado dinámicamente mediante arrays y template strings.
- Búsqueda por texto con `debounce` para evitar filtrar en cada pulsación.
- Filtro por categorías y favoritos.
- Sistema de favoritos persistente.
- Carrito de compras: agregar, aumentar, disminuir, eliminar ítems y calcular subtotales.
- Persistencia mediante `localStorage` con manejo de errores `try/catch` al leer y guardar.
- Notificaciones dinámicas con Toasts de Bootstrap.
- Modo oscuro / claro con memoria de preferencias y manejo de errores.
- Formulario de checkout con validaciones propias en JavaScript y expresión regular para el teléfono.
- Spinner simulado mientras se procesa la confirmación del pedido.
- JavaScript organizado con ES Modules (`type="module"`).

## Organización de archivos JavaScript

- `datos.js`: catálogo de productos.
- `productos.js`: búsqueda, filtros y consulta de productos.
- `carrito.js`: operaciones y persistencia del carrito.
- `favoritos.js`: operaciones y persistencia de favoritos.
- `formulario.js`: validación y confirmación del pedido.
- `ui.js`: renderizado, notificaciones y tema visual.
- `helpers.js`: funciones auxiliares, debounce y acceso seguro a `localStorage`.
- `main.js`: punto de entrada; conecta los módulos y registra los eventos.

## Cómo ejecutar el proyecto
1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar `index.html` mediante la extensión **Live Server**. Se utiliza `type="module"`, por eso se recomienda abrirlo desde un servidor local y no directamente como archivo.
