# ADR-0019: Recursos servidos desde el propio sitio, con las fotos en el repositorio

- **Estado:** Aceptada
- **Fecha:** 2026-12-29
- **Reemplaza a:** [ADR-0002](0002-recursos-servidos-desde-el-propio-sitio.md)

## Contexto

[ADR-0002](0002-recursos-servidos-desde-el-propio-sitio.md) decidió que el
navegador del visitante no le pide nada a un tercero al cargar el sitio, porque
cada petición le entregaría su IP y el aviso de privacidad afirma que no hay
transferencias a terceros. Ese motivo sigue vigente.

El mismo ADR eligió descargar las fotos de la landing desde Unsplash en cada
build. Al usarlo apareció el costo que ya anticipaba:

- Si `images.unsplash.com` tarda más de 10 segundos, el build completo falla.
  Se vio en 2 de 5 corridas locales el 2026-12-02 (issue #76).
- `Verify` ejecuta el build y es un check requerido en `main` desde el
  2026-12-28 (issue #67). Una falla de Unsplash bloquearía cambios que no
  tienen relación con las fotos.

ADR-0002 descartó guardar las fotos en el repositorio por dos motivos: agregar
binarios y tener que reoptimizarlas a mano. Son solo cinco fotos, y Astro genera
los tamaños para cada pantalla a partir de un archivo local igual que a partir
de una URL.

## Decisión

Servimos desde el propio sitio todos los recursos que la página necesita para
mostrarse, y el build no descarga ninguno.

- **Imágenes**: se guardan en `src/assets/`, incluidas las que vienen de otros
  sitios, y Astro genera los tamaños en el build. Las fotos se guardan ya
  recortadas y en WebP. `image.domains` queda vacío.
- **Fuentes**: se instalan como paquetes de npm (Fontsource) y se empaquetan con
  el build. No se usan CDN de fuentes.
- **Créditos**: la landing sigue nombrando a los autores de las fotos y a
  Unsplash, con enlaces a sus perfiles.
- **Enlaces** a otros sitios (WhatsApp, redes, autores de fotos) no son
  recursos: el visitante decide abrirlos y quedan fuera de esta regla.

Cualquier excepción (un mapa, un video embebido, analítica) exige un ADR nuevo
y actualizar el aviso de privacidad en el mismo cambio.

## Alternativas consideradas

**Seguir descargando las fotos y reintentar cuando falle.** No agrega binarios.
Se descarta porque solo reduce las fallas: una caída más larga que los
reintentos, o una foto borrada, rompe el build igual, y el código de reintentos
habría que mantenerlo.

**Guardar las descargas en la caché del CI.** Se descarta porque la caché puede
vencer o empezar vacía, y no ayuda en una copia nueva del repositorio.

**Guardar los JPEG tal como los entrega Unsplash.** Evita comprimir dos veces.
Se descarta porque ocupan casi el doble y la diferencia en los tamaños
publicados es mínima.

## Consecuencias

**A favor:**

- El build y el CI no dependen de Unsplash ni de que una foto siga publicada.
- El aviso de privacidad sigue siendo cierto sin cambios.

**En contra:**

- El repositorio crece cerca de 1 MB, y cada foto que se reemplace queda en el
  historial.
- Las fotos se comprimen dos veces (al guardarlas y al generar los tamaños), con
  una pérdida pequeña de calidad.
- Cambiar una foto exige descargarla, recortarla y convertirla a mano.
- Las fuentes agregan dos dependencias de npm que hay que actualizar.
- Ningún chequeo automático impide que alguien agregue un recurso externo; la
  regla se sostiene con revisión.

## Alcance

Cubre los recursos que el navegador carga al mostrar una página y las imágenes
que usa el build. No cubre la descarga de paquetes de npm ni el hosting
(Firebase).
