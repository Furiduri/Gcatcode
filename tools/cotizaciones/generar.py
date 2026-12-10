"""Render a GCatcode quote from its datos.json.

Usage:  python tools/cotizaciones/generar.py <vault>/Attachments/gcatcode/cotizaciones/2026/<folio>-<client>/datos.json
Output, next to datos.json: cotizacion.html, <numero>.png and <numero>.pdf (1240 px wide, height fits the content).
Client data lives in the vault, never in this repository (it is public).

Pricing rules (vault note `precios-paginas-estaticas`):
- Real value = hours of each activity x tarifa_hora.
- If precio_promocion is set, the difference from the real value is shown as a discount.
- Extras (e.g. additional pages) are added without discount.
- Every price includes VAT; the total is split into subtotal without VAT + VAT (rate `iva`, 16 %).
- Deposit = percentage of the total; if that exceeds the minimum, paying the minimum is enough
  (the client may pay more). The rest is the balance.
Requires Google Chrome (see CHROME). See tools/README.md.
"""

import html
import json
import re
import subprocess
import sys
from datetime import date, timedelta
from pathlib import Path

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
ANCHO = 1240
MARGEN_PDF = 16  # px added to the PDF page height; 8 is the measured minimum
AQUI = Path(__file__).resolve().parent
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
         "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def pesos(valor):
    texto = f"${abs(valor):,.2f}".removesuffix(".00")
    return f"−{texto}" if valor < 0 else texto


def fecha_larga(d):
    return f"{d.day} de {MESES[d.month - 1]} de {d.year}"


def esc(texto):
    return html.escape(str(texto))


def calcular(datos):
    tarifa = datos["tarifa_hora"]
    valor_real = sum(a["horas"] * tarifa for a in datos["actividades"])
    promo = datos.get("precio_promocion")
    descuento = valor_real - promo if promo is not None else 0
    if descuento < 0:
        sys.exit(f"El precio de promocion ({promo}) supera el valor real ({valor_real}).")
    extras = sum(e["cantidad"] * e["precio"] for e in datos.get("extras", []))
    total = valor_real - descuento + extras
    subtotal = round(total / (1 + datos["iva"]), 2)
    regla = datos["anticipo"]
    anticipo = total * regla["porcentaje"] / 100
    if regla.get("minimo") is not None:
        anticipo = min(anticipo, regla["minimo"])
    anticipo = round(anticipo, 2)
    return {"valor_real": valor_real, "descuento": descuento, "extras": extras, "subtotal": subtotal, "iva": round(total - subtotal, 2), "total": total, "anticipo": anticipo, "saldo": round(total - anticipo, 2)}


def fila(nombre, detalle, cantidad, precio, importe):
    detalle_html = f'<div class="detail">{esc(detalle)}</div>' if detalle else ""
    return (f'<tr><td><div class="name">{esc(nombre)}</div>{detalle_html}</td>'
            f'<td>{esc(cantidad)}</td><td>{pesos(precio)}</td><td>{pesos(importe)}</td></tr>')


def render(datos, c):
    tarifa = datos["tarifa_hora"]
    filas = [fila(a["nombre"], a.get("detalle"), f'{a["horas"]} h', tarifa, a["horas"] * tarifa)
             for a in datos["actividades"]]
    filas += [fila(e["nombre"], e.get("detalle"), e["cantidad"], e["precio"], e["cantidad"] * e["precio"])
              for e in datos.get("extras", []) if e["cantidad"] > 0]

    def renglon(etiqueta, valor, clase=""):
        return f'<div class="row {clase}"><span>{etiqueta}</span><span>{valor}</span></div>'

    totales = [renglon("Valor del proyecto", pesos(c["valor_real"]))]
    if c["descuento"]:
        totales.append(renglon(esc(datos.get("etiqueta_descuento", "Descuento")), pesos(-c["descuento"]), "discount"))
    if c["extras"]:
        totales.append(renglon("Adicionales", pesos(c["extras"])))
    totales.append(renglon("Subtotal sin IVA", pesos(c["subtotal"]), "muted"))
    totales.append(renglon(f'IVA ({datos["iva"] * 100:g} %)', pesos(c["iva"]), "muted"))
    totales.append(f'<div class="total"><span>TOTAL<small> IVA incluido</small></span><span>{pesos(c["total"])} MXN</span></div>')

    regla = datos["anticipo"]
    porcentaje = c["total"] * regla["porcentaje"] / 100
    etiqueta = "Anticipo mínimo" if c["anticipo"] < porcentaje else f'Anticipo ({regla["porcentaje"]} %)'
    # Optional override, e.g. when the quote documents payments already received.
    etiqueta = esc(datos.get("etiqueta_anticipo", etiqueta))
    pago = (f'<div class="pay-row"><span>{etiqueta}</span><span>{pesos(c["anticipo"])}</span></div>'
            f'<div class="pay-row"><span>{esc(datos.get("momento_saldo", "Saldo"))}</span><span>{pesos(c["saldo"])}</span></div>'
            f'<small>{esc(datos.get("nota_pago", ""))}</small>')

    cliente = datos["cliente"]
    lineas = [f'<p><strong>{esc(cliente["nombre"])}</strong></p>']
    lineas += [f"<p>{esc(l)}</p>" for l in cliente.get("lineas", [])]

    proyecto = datos["proyecto"]
    incluye = "".join(f"<li>{esc(i)}</li>" for i in proyecto.get("incluye", []))

    emitida = date.fromisoformat(datos["fecha"])
    valores = {
        "logo": logo(),
        "numero": esc(datos["numero"]),
        "fecha": fecha_larga(emitida),
        "vigencia": fecha_larga(emitida + timedelta(days=datos["vigencia_dias"])),
        "cliente_etiqueta": esc(cliente.get("etiqueta", "Cliente")),
        "cliente": "".join(lineas),
        "proyecto_titulo": esc(proyecto["titulo"]),
        "proyecto_descripcion": esc(proyecto["descripcion"]),
        "proyecto_incluye": f'<ul class="includes">{incluye}</ul>' if incluye else "",
        "columna_cantidad": "Cantidad",
        "filas": "".join(filas),
        "totales": "".join(totales),
        "pago": pago,
        "condiciones": "".join(f"<li>{esc(t)}</li>" for t in datos["condiciones"]),
    }
    plantilla = (AQUI / "plantilla.html").read_text(encoding="utf-8")
    return re.sub(r"\{\{(\w+)\}\}", lambda m: valores[m.group(1)], plantilla)


def logo():
    svg = (AQUI / "logo.svg").read_text(encoding="utf-8")
    return svg[svg.index("<svg"):]


def chrome(*args):
    base = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
            "--force-device-scale-factor=1", "--virtual-time-budget=8000"]
    return subprocess.run(base + list(args), capture_output=True, text=True, encoding="utf-8").stdout


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    ruta = Path(sys.argv[1]).resolve()
    datos = json.loads(ruta.read_text(encoding="utf-8"))
    calculo = calcular(datos)

    pagina = ruta.parent / "cotizacion.html"
    pagina.write_text(render(datos, calculo), encoding="utf-8")
    url = pagina.as_uri()

    medida = re.search(r"<title>(\d+)</title>", chrome(f"--window-size={ANCHO},1000", "--dump-dom", url))
    if not medida or int(medida.group(1)) < 100:
        sys.exit("No se pudo medir la pagina; revisa que Chrome y las fuentes carguen.")
    alto = int(medida.group(1))

    imagen = ruta.parent / f'{datos["numero"]}.png'
    chrome(f"--window-size={ANCHO},{alto}", f"--screenshot={imagen}", url)
    documento = exportar_pdf(pagina, alto, ruta.parent / f'{datos["numero"]}.pdf')
    print(json.dumps(calculo, ensure_ascii=False))
    print(imagen)
    print(documento)


def exportar_pdf(pagina, alto, destino):
    """PDF de una sola pagina del mismo tamano que la imagen (sin cortes ni encabezados del navegador)."""
    impresion = pagina.with_name(pagina.stem + ".print.html")
    # Chrome rounds px to pt when printing, so a page exactly `alto` tall pushes the
    # last line to a second page. A small white margin keeps it on one page.
    regla = f"@page {{ size: {ANCHO}px {alto + MARGEN_PDF}px; margin: 0; }} html, body {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}"
    impresion.write_text(pagina.read_text(encoding="utf-8").replace("</style>", regla + "\n</style>", 1), encoding="utf-8")
    chrome("--no-pdf-header-footer", f"--print-to-pdf={destino}", impresion.as_uri())
    impresion.unlink()
    if not destino.exists():
        sys.exit("Chrome no genero el PDF.")
    return destino


if __name__ == "__main__":
    main()
