#!/usr/bin/env bash
# Cambia las URL absolutas del sitio al dominio propio.
# Uso (desde la carpeta del repo):  ./cambiar-dominio.sh https://alainguerra.com
# Después: agregue el archivo CNAME con su dominio y configúrelo en GitHub Pages o Cloudflare Pages.
set -euo pipefail
NUEVO="${1:?Indique el dominio, p. ej. https://alainguerra.com}"
NUEVO="${NUEVO%/}"
ANTERIOR="https://alain507.github.io/abogado"
grep -rl "$ANTERIOR" --include=*.html --include=*.xml --include=*.txt . | while read -r f; do
  sed -i "s#${ANTERIOR}#${NUEVO}#g" "$f"
done
echo "${NUEVO#https://}" > CNAME
echo "Listo: URL cambiadas a ${NUEVO} y CNAME creado."
