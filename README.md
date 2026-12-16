# Viajes Maya — Prototipo web v1

Prototipo navegable del rediseño de [viajesmaya.com.co](https://viajesmaya.com.co): agencia de viajes y tour operador receptivo en Colombia (RNT 10788).

## Páginas

| Página | Archivo |
|---|---|
| Inicio | `index.html` |
| Descubre Colombia (receptivo) | `colombia.html` |
| Tour con calculadora por persona | `tour.html?id=city-tour` |
| Catálogo de viajes | `planes.html` |
| Plan mayorista con cotizador | `plan.html?id=corea-japon` |
| Para agencias (B2B) | `agencias.html` |
| Folleto PDF automático | `brochure.html?id=corea-japon` · `brochure.html?catalogo=colombia` |

Idioma ES / EN y moneda USD / COP / EUR desde el encabezado.

## Ver en local

Abrir `index.html` en Chrome, o servir la carpeta:

```bash
python3 -m http.server 5191
```

## Notas

- Prototipo estático (HTML, CSS y JS sin dependencias). La versión de producción se implementa en WordPress.
- Precios, fechas y cupos marcados **EJEMPLO** son provisionales hasta que el cliente los confirme.
- Fotos: Unsplash License (ver `assets/img/CREDITOS.md`). Generador de QR: qrcode-generator (MIT).
