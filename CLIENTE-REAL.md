# El Manitas de Sevilla · «La persiana» (17/12/2026)

Web hecha desde cero a partir del encargo de Claude Design «manitas-la-persiana» (no viene de un
template de `kit`). Core `@andrei-leads/core` ^0.9.0. Estilo del local: persiana naranja, rótulo
azul, papel crema y el monigote del mural (permiso de Ysst para usar el dibujo, 16/12/2026; el dibujo
va sin la firma del pintor).

## 1. Datos pendientes del cliente (no inventar)

Todos marcados con `// PROVISIONAL` o `// PENDIENTE` en `site.config.ts`:

| Dato | Ahora | Qué falta |
|---|---|---|
| Teléfono principal (`contacto.telefono`) | 635 105 252 (el de la persiana) | Confirmar si el principal es este o el fijo 954 047 385 |
| WhatsApp (`contacto.whatsapp` y `telefonosExtra.calle`) | 635 849 599 | Confirmar qué móvil tiene WhatsApp |
| Dirección | C/ Rico Cejudo, 67 (ficha de Google) | El cartel dice C/ Miguel Adán 22 |
| Titular, NIF, email | Ficticios (`00000000T`, `.example`) | Datos reales para el aviso legal |
| Reseñas | 3 de Google, puntuación 5 provisional | Confirmar la puntuación de cada una en la ficha. Sin `valoracion`: la media (3,7) no se enseña |
| `empresa.historia` | Textos del canvas | Revisar con el dueño |
| `seo.url` | `web-manitas-sevilla.vercel.app` | Dominio |

`telefonosExtra` (fijo del taller y móvil «Estoy en la calle») es un export aparte de
`site.config.ts`, fuera del contrato de core (decisión de Ysst, 17/12/2026).

## 2. Piezas propias de este diseño

- `components/Monigote.tsx` y `MonigoteAnimado.tsx`: el monigote del hero. Se ve el dibujo quieto
  (`public/monigote/reposo.webp`) y, tras cargar la página, el vídeo de los martillazos. **No cambiar el dibujo.**
- El resto de animaciones, solo con CSS en `app/persiana.css` (transform y opacity): persiana que sube con
  el scroll y carteles que se pegan (`animation-timeline: view()` dentro de `@supports`). Con movimiento
  reducido, todo quieto. El `<h1>`, el teléfono y los botones del hero no se mueven nunca.
- Poses y cabeza mini en `public/marca/`: el dibujo definitivo aprobado por el cliente (26/12/2026), con sus
  tres colores propios (#FD741B, #ECEAE8, #141414; no pasarlos a los tokens). El favicon sale de la mini
  (`app/icon.svg`, `app/icon1.png` de 32 px y `app/apple-icon.png` de 180 px sobre crema).
- Poses estáticas e iconos de servicio en `public/iconos/<slug>.svg` (sin icono,
  sale el de «manitas para todo»).
- Textos fijos del canvas que no están en el contrato: `lib/textos.ts` (lista del taller, frase del
  dueño, garantías, extras por servicio, pies de foto). Mensajes de WhatsApp de usted: `lib/mensajes.ts`.
- Texto pequeño sobre naranja siempre en tinta `#1A1A1A`; azul sobre naranja solo en grande y en
  negrita; el teléfono pintado usa `#133A78`.

## 3. Sin `/trabajos`

`trabajos: []`: no hay fotos de trabajos propias (las dos de vestidores de la ficha parecen de stock).
`/trabajos` da 404 y no sale en el menú ni en el sitemap.

## 4. Antes de publicar

1. Sustituir los datos del punto 1.
2. `seo.indexar: true` solo con los datos reales.
3. Vercel: `NPM_RC` y Analytics → Enable antes del primer despliegue (`analitica.vercel: true`).
4. Comprobar: un solo `<h1>` por página, `/servicios/no-existe` da 404 dos veces seguidas,
   botones de llamar y WhatsApp en todas las páginas, aviso de cookies y mapa en `/contacto`.
