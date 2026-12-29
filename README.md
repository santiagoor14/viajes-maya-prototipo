# Viajes Maya · sitio web

Sitio estático en HTML, CSS y JavaScript. No necesita instalación, compilación ni base de datos: se copia la carpeta completa a cualquier hosting (GitHub Pages, Netlify, Vercel, cPanel) y funciona. Todas las rutas son relativas.

Para verlo en un computador: `python3 -m http.server` en esta carpeta y abrir `http://localhost:8000`.

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio |
| `planes.html` · `plan.html?id=…` | Catálogo y ficha de cada programa |
| `colombia.html` · `tour.html?id=…` | Colombia y ficha de cada tour |
| `transporte.html` | Flota, tarifas 2027 y solicitud |
| `hoteles.html` | Hoteles, fincas y experiencias |
| `nosotros.html` | Quiénes somos |
| `agencias.html` | Página para agencias |
| `recomendaciones.html` | Antes de viajar |
| `terminos.html` · `privacidad.html` · `creditos.html` | Textos legales y créditos de fotos |
| `brochure.html?id=…` | Folleto PDF de un programa; `?catalogo=colombia` para el catálogo de tours |

## Dónde se cambia cada cosa

- `assets/js/data.js`: contacto, tours, programas, fechas, precios en dólares y tasas de cambio.
- `assets/js/tarifas.js`: transporte, hoteles y experiencias, en pesos.
- Cada dato se edita una sola vez y se actualiza en tarjetas, fichas y folletos PDF.
- Las salidas que ya pasaron se ocultan solas. `price: null` muestra «A cotizar».
- El mapa «Tu ruta» se dibuja solo con las ciudades del programa (`cities`) y sus coordenadas (`geo`), en `data.js`. El fondo de países está en `mapas.js`; si se agrega un programa o cambian sus ciudades, se regenera con `herramientas/generar-mapas.js` (instrucciones dentro del archivo). Datos: Natural Earth, dominio público.
- Los textos en español están en el HTML; los textos en inglés, en `PAGE_EN` al final de cada página.
- Al cambiar un archivo de `assets`, subir el número `?v=23` en los HTML para que los navegadores carguen la versión nueva.

## Configuración pendiente (en `data.js`)

- `payment.wompiLink`: link de pago de Wompi. Vacío, el código QR abre WhatsApp para pedir los datos de pago. Al llenarlo, el QR y el botón abren Wompi.
- `formEndpoint`: URL de un servicio de formularios que reciba JSON por POST. Vacío, cada formulario deja el mensaje escrito y el visitante lo envía por WhatsApp o por su correo a gerencia@viajesmaya.com.co.
- `social.googleReviews`: enlace para dejar reseñas en Google. Vacío, el bloque no aparece.
- `rates`: tasas de referencia para pesos y euros. Actualizarlas periódicamente.
- `terminos.html` y `privacidad.html` llevan la nota «Versión preliminar». Quitarla cuando se validen los textos.
