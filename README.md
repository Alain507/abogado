# Sitio web — Alain Guerra

Sitio estático (HTML + CSS + JavaScript) con dos líneas de servicio bajo una misma marca.
Publicado con GitHub Pages: https://alain507.github.io/abogado/

## Estructura
- `index.html` — portada con dos botones: Asesoría legal | Ciberseguridad
- `abogado/` — sitio legal (sin precios; honorarios según Tarifa del CNA)
  - `abogado/articulos/` — guías legales
- `ciberseguridad/` — servicios técnicos con precios «desde», proyectos y contacto
- `en/` — versión en inglés (`en/`, `en/abogado/`, `en/ciberseguridad/`, `en/privacy.html`)
- `privacidad.html` — política de privacidad (Ley 81 de 2019) y aviso legal
- `articulos/` — redirecciones de las direcciones antiguas de los artículos
- `css/styles.css`, `js/main.js`, `img/`

## Dominio propio
Cuando compre el dominio: `./cambiar-dominio.sh https://alainguerra.com`, haga commit y push,
y configure el dominio en GitHub Pages (Settings → Pages → Custom domain).

## Actualizar
Edite los archivos, haga commit y push a la rama `main`. GitHub Pages publica en uno o dos minutos.
Si cambia el CSS o JS, actualice el parámetro `?v=` en las páginas para forzar la recarga.
