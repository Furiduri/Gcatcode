"""Render the delivery record of a GCatcode project from its acta.json.

Usage:  python tools/cotizaciones/generar_acta.py <vault>/Attachments/gcatcode/cotizaciones/2026/<folio>-<client>/acta.json
Output, next to acta.json: acta.html, <numero>.png and <numero>.pdf, with the same look as the quote
(it reuses generar.py, so run it as a script, not with `python -I`).
Client data lives in the vault, never in this repository (it is public). See tools/README.md.
"""

import json
import re
import sys
from datetime import date
from pathlib import Path

from generar import ANCHO, AQUI, chrome, esc, exportar_pdf, fecha_larga, logo


def items(lista):
    return "".join(f"<li>{esc(t)}</li>" for t in lista)


def render(datos):
    entregables = "".join(
        f'<tr><td><div class="name">{esc(e["nombre"])}</div><div class="detail">{esc(e.get("detalle", ""))}</div></td>'
        f'<td><span class="status{"" if e.get("entregado", True) else " pending"}">{esc(e.get("estado", "Entregado"))}</span></td></tr>'
        for e in datos["entregables"]
    )
    accesos = "".join(
        f'<tr><td><div class="name">{esc(a["servicio"])}</div><div class="detail">{esc(a.get("detalle", ""))}</div></td>'
        f'<td class="mono">{esc(a["titular"])}</td><td class="mono">{esc(a["condiciones"])}</td></tr>'
        for a in datos["accesos"]
    )
    cliente = datos["cliente"]
    lineas = [f'<p><strong>{esc(cliente["nombre"])}</strong></p>'] + [f"<p>{esc(l)}</p>" for l in cliente.get("lineas", [])]
    firmas = "".join(
        f'<div class="sign"><div class="role">{esc(f["rol"])}</div><div class="who">{esc(f["nombre"])}</div>'
        f'<div class="org">{esc(f["organizacion"])}</div></div>'
        for f in datos.get("firmas", [])
    )
    firmas = f'<section class="signatures">{firmas}</section>' if firmas else ""
    valores = {
        "logo": logo(),
        "numero": esc(datos["numero"]),
        "fecha": fecha_larga(date.fromisoformat(datos["fecha"])),
        "referencia": esc(datos["referencia"]),
        "cliente": "".join(lineas),
        "proyecto_titulo": esc(datos["proyecto"]["titulo"]),
        "proyecto_descripcion": esc(datos["proyecto"]["descripcion"]),
        "entregables": entregables,
        "accesos": accesos,
        "responsabilidades": items(datos["responsabilidades_cliente"]),
        "garantia": items(datos["garantia"]),
        "nota": datos["nota"],  # trusted: written by GCatcode, may contain <strong>
        "firmas": firmas,
    }
    plantilla = (AQUI / "plantilla-acta.html").read_text(encoding="utf-8")
    return re.sub(r"\{\{(\w+)\}\}", lambda m: valores[m.group(1)], plantilla)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    ruta = Path(sys.argv[1]).resolve()
    datos = json.loads(ruta.read_text(encoding="utf-8"))

    pagina = ruta.parent / "acta.html"
    pagina.write_text(render(datos), encoding="utf-8")
    url = pagina.as_uri()

    medida = re.search(r"<title>(\d+)</title>", chrome(f"--window-size={ANCHO},1000", "--dump-dom", url))
    if not medida or int(medida.group(1)) < 100:
        sys.exit("No se pudo medir la pagina; revisa que Chrome y las fuentes carguen.")
    alto = int(medida.group(1))

    imagen = ruta.parent / f'{datos["numero"]}.png'
    chrome(f"--window-size={ANCHO},{alto}", f"--screenshot={imagen}", url)
    print(imagen)
    print(exportar_pdf(pagina, alto, ruta.parent / f'{datos["numero"]}.pdf'))


if __name__ == "__main__":
    main()
