"""Render the ad images of a GCatcode promotion from its anuncio.json.

Usage:  python tools/anuncios/generar.py <vault>/Attachments/gcatcode/cotizaciones/2026/<folio>-<client>/anuncio.json
Output, next to anuncio.json: anuncio-post.png (1080x1350, feed and WhatsApp) and
anuncio-estado.png (1080x1920, stories).

Fields: badge, aliado_logo (optional, path to a PNG), titulo, precio, valor_real, incluye[], datos[] (text with
**highlight**), cta, letra_chica and acento ("orgullo" for the rainbow arch or "marca" for the brand greens).
Requires Google Chrome (see CHROME). See tools/README.md.
"""

import html
import json
import re
import subprocess
import sys
from pathlib import Path

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
AQUI = Path(__file__).resolve().parent
LOGO = AQUI.parent / "cotizaciones" / "logo.svg"
FORMATOS = {"post": 1350, "estado": 1920}
ACENTOS = {
    "orgullo": ["#e40303", "#ff8c00", "#ffed00", "#008026", "#24408e", "#732982"],
    "marca": ["#00bf63", "#7ed957", "#00bf63"],
}


def esc(texto):
    return html.escape(str(texto))


def resaltar(texto):
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", esc(texto))


def arco(colores, radio=350, hueco=150):
    # Concentric bands in px, from the outside in (first color is the outer
    # band), drawn as a half circle anchored at the bottom center of the arch.
    ancho = (radio - hueco) / len(colores)
    paradas = []
    for i, color in enumerate(reversed(colores)):
        inicio = hueco + i * ancho
        paradas.append(f"{color} {inicio:.0f}px {inicio + ancho:.0f}px")
    return (f"radial-gradient(circle {radio}px at 50% 100%, transparent 0 {hueco}px, "
            + ", ".join(paradas) + f", transparent {radio}px)")


def badge(datos, ruta_datos):
    # With "aliado_logo" (path relative to anuncio.json), the partner's logo
    # sits on a white pill so its original colors stay untouched.
    logo = datos.get("aliado_logo")
    if not logo:
        return f'<div class="badge h">{esc(datos["badge"])}</div>'
    src = (ruta_datos.parent / logo).resolve().as_uri()
    return (f'<div class="badge aliado h"><img src="{src}" alt="">'
            f'<span>{esc(datos["badge"])}</span></div>')


def render(datos, formato, ruta_datos):
    colores = ACENTOS[datos.get("acento", "marca")]
    svg = LOGO.read_text(encoding="utf-8")
    valores = {
        "formato": formato,
        "badge_fondo": "linear-gradient(90deg, " + ", ".join(colores) + ")" if len(colores) > 3 else colores[1],
        "arco": arco(colores),
        "logo": svg[svg.index("<svg"):],
        "badge_html": badge(datos, ruta_datos),
        "titulo": esc(datos["titulo"]),
        "precio": esc(datos["precio"]),
        "valor_real": esc(datos["valor_real"]),
        "incluye": "".join(f"<li>{esc(i)}</li>" for i in datos["incluye"]),
        "datos": "".join(f"<span>{resaltar(d)}</span>" for d in datos["datos"]),
        "cta": esc(datos["cta"]),
        "letra_chica": esc(datos["letra_chica"]),
    }
    plantilla = (AQUI / "plantilla.html").read_text(encoding="utf-8")
    return re.sub(r"\{\{(\w+)\}\}", lambda m: valores[m.group(1)], plantilla)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    ruta = Path(sys.argv[1]).resolve()
    datos = json.loads(ruta.read_text(encoding="utf-8"))
    for formato, alto in FORMATOS.items():
        pagina = ruta.parent / f"anuncio-{formato}.html"
        pagina.write_text(render(datos, formato, ruta), encoding="utf-8")
        imagen = ruta.parent / f"anuncio-{formato}.png"
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        "--force-device-scale-factor=1", "--virtual-time-budget=8000",
                        f"--window-size=1080,{alto}", f"--screenshot={imagen}", pagina.as_uri()],
                       capture_output=True)
        print(imagen)


if __name__ == "__main__":
    main()
