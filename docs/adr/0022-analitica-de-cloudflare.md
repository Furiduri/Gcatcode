# ADR-0022: Analítica de visitas con Cloudflare Web Analytics

- **Estado:** Aceptada
- **Fecha:** 2026-12-29

## Contexto

[ADR-0019](0019-fotos-de-la-landing-en-el-repositorio.md) decidió que el
navegador del visitante no le pide recursos a terceros, y que cualquier
excepción, como la analítica, exige un ADR nuevo y actualizar el aviso de
privacidad en el mismo cambio.

`gcatcode.com` pasa por el proxy de Cloudflare. Al preparar las cabeceras de
seguridad (issue #64) se encontró que Cloudflare ya agregaba su script de
analítica a cada página, mientras el aviso de privacidad afirmaba que el sitio
no usa herramientas de analítica. El script no está en el código del repositorio.

El propietario quiere conservar esa medición.

## Decisión

Usamos Cloudflare Web Analytics en `gcatcode.com`, como única excepción a la
regla de ADR-0019, que sigue vigente para todo lo demás.

- **Inyección**: la hace Cloudflare desde su panel. El repositorio no incluye el
  script ni su identificador.
- **Política de seguridad**: la `Content-Security-Policy` de `firebase.json`
  permite, además del propio sitio, solo scripts de
  `https://static.cloudflareinsights.com`. Los datos se envían a `/cdn-cgi/rum`,
  en el mismo dominio.
- **Aviso de privacidad**: nombra el servicio, los datos que se envían y para qué
  se usan, en español y en inglés.

## Alternativas consideradas

**No medir las visitas.** Mantiene ADR-0019 sin excepciones. Se descarta porque
el propietario quiere saber cuántas visitas recibe el sitio y cómo carga.

**Google Analytics.** Ofrece más detalle. Se descarta porque usa cookies y agrega
otro proveedor, mientras que Cloudflare ya atiende todo el tráfico del sitio.

## Consecuencias

**A favor:**

- Hay datos de visitas y de velocidad sin cookies y sin código que mantener.
- No se agrega un proveedor: Cloudflare ya recibe cada petición por su proxy.

**En contra:**

- El navegador carga un script de otro dominio, y la política de seguridad confía
  en lo que ese dominio publique.
- La medición se activa fuera del repositorio: si se apaga o se cambia en
  Cloudflare, el aviso de privacidad deja de ser exacto y ningún chequeo lo
  detecta.
- Quien bloquea scripts no aparece en las cifras.

## Alcance

Cubre solo `gcatcode.com`. La vista previa de los PR no pasa por Cloudflare y no
mide visitas. Los subdominios de otros proyectos deciden por su cuenta.
