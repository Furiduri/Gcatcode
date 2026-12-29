# ADR-0020: Idiomas con diccionarios tipados y español por defecto

- **Estado:** Aceptada
- **Fecha:** 2026-12-29

## Contexto

Este ADR registra una decisión en vigor desde el 2026-10-02 (PR #10 y PR #12).
Las alternativas se evaluaron al redactar este documento.

- El sitio se publica en español e inglés. Hasta el PR #10, cada idioma era una
  copia completa de cada página: agregar un idioma obligaba a duplicar páginas y
  cada cambio se repetía una vez por idioma (issue #7).
- El sitio se dirige principalmente al mercado mexicano. El inglés era el idioma
  por defecto antes del PR #12.
- `astro build` no revisa los tipos de TypeScript, así que un diccionario
  incompleto podía publicarse sin aviso.

## Decisión

Cada ruta tiene una sola plantilla, y los textos viven en un diccionario por
idioma.

- **Idioma por defecto**: español, sin prefijo en la URL (`/`). Los demás usan
  su código (`/en/`). Los nombres de las rutas no se traducen (`/en/projects/`,
  `/en/privacidad/`).
- **Registro de idiomas**: `src/i18n/config.ts` es la única fuente. De ahí salen
  las rutas, el selector de idioma, las etiquetas `hreflang` y el sitemap.
- **Diccionarios**: `src/i18n/locales/<idioma>.ts`, todos con el tipo
  `Dictionary` de `src/i18n/types.ts`. Los datos que no cambian con el idioma
  (precios, fechas, enlaces) viven en `src/data/` y se insertan en los textos.
- **Paridad obligatoria**: al compilar, `src/i18n/utils.ts` compara cada
  diccionario con el del idioma por defecto y detiene el build si falta una
  clave o una lista tiene otra cantidad de elementos.

## Alternativas consideradas

**Una copia de cada página por idioma.** Es lo que había y no necesita
herramientas. Se descarta porque el trabajo crece con cada idioma y las copias
se desincronizan.

**Inglés como idioma por defecto.** Es lo que había cuando el sitio era solo el
CV. Se descarta porque el sitio se dirige principalmente al mercado mexicano.

**Prefijo también para el español (`/es/`).** Todas las rutas tendrían la misma
forma. Se descarta porque la dirección principal del dominio quedaría reducida a
una redirección.

**Mostrar el texto en español cuando falte una traducción.** El build nunca
fallaría por un texto pendiente. Se descarta porque publicaría páginas con dos
idiomas mezclados sin que nadie lo note.

## Consecuencias

**A favor:**

- Agregar un idioma requiere un diccionario y registrarlo, sin páginas nuevas.
- Ningún idioma se publica con textos faltantes.

**En contra:**

- Todo cambio de texto exige escribir todos los idiomas en el mismo cambio.
- La paridad compara la estructura, no el contenido: una traducción incorrecta,
  desactualizada o sin traducir pasa el control.
- Un marcador mal escrito, como `{precoi}`, se publica tal cual: el build no lo
  detecta (issue #66).
- Con el cambio de idioma por defecto, las direcciones anteriores necesitan
  redirecciones permanentes en `firebase.json`.
- Las rutas en inglés conservan algunos nombres en español.

## Verificación

- PR #10: al quitar una clave de `es.ts`, el build falló y nombró la clave
  faltante.
- `tests/i18n.test.ts` prueba la comparación de diccionarios y corre en `Verify`,
  un check requerido en `main`.
- 2026-12-29: `/es/`, `/es/projects/` y `/cv/projects/` redirigen en producción.
