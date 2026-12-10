#!/usr/bin/env bash
# M-09.1 · Comprueba que la preview de Netlify sirve los archivos del commit indicado (TEC-08).
# Uso: bash recursos/m09-trabajo/verificar-preview.sh <commit> [url-base]
# Compara el tamaño y el SHA-256 de cada archivo de public/ con el del commit.
# index.html y creditos.html se informan aparte: Netlify los modifica (formulario, URL limpias, barra).
set -u
C="${1:?commit}"
B="${2:-https://deploy-preview-6--funcasor-logopedia.netlify.app}"
iguales=0; distintos=0; html=""
while IFS= read -r f; do
  rel="${f#public/}"
  esperado=$(git show "$C:$f" | sha256sum | cut -c1-64)
  servido=$(curl -s --compressed "$B/$rel?v=$C" | sha256sum | cut -c1-64)
  case "$rel" in
    index.html|creditos.html)
      html="$html $rel:$([ "$esperado" = "$servido" ] && echo idéntico || echo modificado-por-Netlify)";;
    *)
      if [ "$esperado" = "$servido" ]; then iguales=$((iguales+1)); else distintos=$((distintos+1)); echo "DISTINTO $rel"; fi;;
  esac
done < <(git ls-tree -r --name-only "$C" -- public/)
echo "iguales=$iguales distintos=$distintos$html"
# La página servida debe incluir la cabecera nueva
curl -s "$B/?v=$C" | grep -c 'site-header-bar\|nav.js\|Empezar ejercicios' | sed 's/^/marcas-M-09.1-en-index=/'
