# Koki Studio

Landing page oficial de **Koki Studio**, el punto de entrada que conecta **Koki Play** (`https://kokiplay.site/`) y **Virtual Desk** (`https://gabect.github.io/VirtualDesk/`).

## Estructura

- `index.html` — Estructura semántica y metadatos SEO / Open Graph.
- `styles.css` — Sistema de diseño en CSS vanilla (paleta cálida caribeña alineada con Koki Play, 100% responsive).
- `app.js` — Catálogo de juegos de Koki Play, registro extensible `WEBAPPS` (con Virtual Desk), selector bilingüe `ES/EN` y animaciones suaves.
- `assets/` — Ilustraciones editoriales y emblema de Koki Studio.

## Cómo agregar futuras WebApps

Abre `app.js` y añade un nuevo objeto al arreglo `WEBAPPS` siguiendo el formato de `virtual-desk`. La tarjeta se renderizará automáticamente en la sección **WebApps del estudio** en español e inglés.

## Vista previa local

```bash
python3 -m http.server 8080
```

Luego abre `http://localhost:8080/` en tu navegador.
