# ADR-0021: Hosting en Firebase con vista previa por PR

- **Estado:** Aceptada
- **Fecha:** 2026-12-29

## Contexto

Este ADR registra una decisión en vigor desde el 2026-04-07 (commit `888500e`).

- El sitio es HTML estático: el build genera `dist/` y no hay servidor propio.
- El repositorio está en GitHub y es público. Todo cambio llega a `main` por un
  pull request que el propietario revisa.
- El propietario eligió Firebase por costo: el sitio cabe en el margen gratuito.
  Al 2026-12-29, Firebase Hosting no cobra hasta 10 GB de almacenamiento y 10 GB
  de transferencia al mes
  ([cuotas](https://firebase.google.com/docs/hosting/usage-quotas-pricing)).
- El proyecto está en el plan Blaze, de pago por uso, que incluye ese mismo
  margen y cobra solo el excedente.
- Las alternativas se evaluaron al redactar este documento, no en su momento.

## Decisión

Publicamos `dist/` en Firebase Hosting, proyecto `cv-gcatcode`, con
`https://gcatcode.com` como dirección canónica. GitHub Actions hace el despliegue:

- **Producción**: cada push a `main` compila y publica
  (`firebase-hosting-merge.yml`). Fusionar un PR equivale a publicar.
- **Vista previa**: cada PR del propio repositorio que cambia el sitio recibe una
  dirección temporal (`firebase-hosting-pull-request.yml`). El workflow filtra
  por rutas, así que **no puede ser un check requerido**: en un PR que solo
  cambia documentación no se ejecuta y lo dejaría esperando.
- **Control antes de fusionar**: la protección de `main` exige `Verify`, que
  incluye el build, `Secret scan` y `no_proposed_adrs`.
- **Redirecciones**: se definen en `firebase.json`, no en Astro.
- **Credencial**: una cuenta de servicio guardada como secreto de GitHub, nunca
  en el repositorio.

## Alternativas consideradas

**GitHub Pages.** También es gratis y no necesitaría credenciales. Se descarta porque
no ofrece vistas previas por PR ni permite definir redirecciones o encabezados
en el servidor.

**Otra plataforma con vistas previas (Netlify, Vercel, Cloudflare Pages).**
Cubren lo mismo que se usa hoy. Se descartan porque el costo actual ya es cero:
migrar llevaría trabajo sin ahorrar nada.

**Publicar a mano desde una computadora.** Permite elegir el momento. Se
descarta porque depende de esa computadora y puede publicar algo distinto a lo
que está en `main`.

**Publicar solo al crear una versión.** Separa fusionar de publicar. Se descarta
porque agrega un paso manual a un sitio que revisa y publica una sola persona.

## Consecuencias

**A favor:**

- Publicar el sitio no cuesta nada mientras el uso quede dentro del margen
  gratuito.
- Lo publicado siempre corresponde a un commit de `main`.
- El propietario revisa el sitio real antes de publicarlo.

**En contra:**

- El margen gratuito tiene un tope. Con el plan Blaze, un pico de visitas no
  apaga el sitio, pero genera un cargo: 0.15 USD por cada GB de transferencia
  por encima de 10 GB al mes. Las fotos y las vistas previas también consumen.
- No hay una pausa entre fusionar y publicar: un error que pase los checks y la
  revisión llega a producción.
- El despliegue compila por su cuenta y no espera a `Verify` en `main`.
- El sitio depende de Google, y las redirecciones están escritas en el formato
  de Firebase.
- Los PR de Dependabot y de forks no reciben vista previa: no tienen acceso a la
  credencial.
- `cv-gcatcode.web.app` muestra el mismo contenido que `gcatcode.com`; solo la
  etiqueta canónica indica cuál es la principal.

## Verificación

- 2026-12-29: `gcatcode.com` y `cv-gcatcode.web.app` responden, y ambas declaran
  `gcatcode.com` como dirección canónica.
- 2026-12-28: con `Verify` como check requerido, GitHub bloqueó un PR que lo
  tenía en rojo (issue #67).

## Verificación pendiente

- El consumo mensual del proyecto y si tiene una alerta de presupuesto, que se
  ven en la consola de Firebase y en Google Cloud.
- Volver a una versión anterior desde la consola de Firebase no se ha probado.

## Alcance

Cubre el hosting de este sitio. El de los proyectos de clientes se rige por
[ADR-0012](0012-servicios-de-terceros-a-cargo-del-cliente.md).
