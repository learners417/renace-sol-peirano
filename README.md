# El Camino R.E.N.A.C.E. — App (v26)

**"Tardaste 9 meses en nacer. Vas a tardar 9 semanas en renacer."**
1 semana = 1 luna = 1 mes de gestación de sí misma. 54 micro-sesiones (6 por semana + domingo libre), alineadas 1:1 con la landing de venta. Ventana de acceso de 12 semanas (9 + gracia), extensión 50% off, membresía RENACIDA post-graduación.

## Acceso (v26)
**1) Link firmado (alta automática desde el pago).** El workflow de GHL llama a `POST /api/alta`
con `email` + `nombre` + `producto`; el endpoint resuelve el plan y devuelve `url`: el link de
acceso, firmado con HMAC y válido 45 días. Ella toca el link y entra sin código y sin contraseña.
Si ya estaba adentro (compró la Semana 1 y después el programa), el link le sube el plan y le
conserva todo el avance. No hay base de datos ni contraseñas: el link firmado es la credencial.
`GET /api/alta` es una sonda para ver si está configurado.

**2) Códigos de acceso** (siguen funcionando, prefijos en `RENACE_CODES`):
SEMANA1- (solo semana 1; upgrade con crédito al cerrarla) · CAMINO- · ACOMP- · INTEGRAL- · EXTENSION- (reabre 12 semanas) · RENACIDA- (membresía).

## Variables de entorno (Vercel)
**Nuevas en v26:** `RENACE_SECRET` (firma de los links — cadena larga y aleatoria; si cambia,
se caen los links ya enviados) · `RENACE_WEBHOOK_KEY` (clave que GHL manda en el header
`x-api-key`) · `NEXT_PUBLIC_APP_URL` (opcional: dominio para armar el link) ·
`RENACE_PRODUCTOS` (opcional: `nombre del producto=plan,otro=plan`) ·
`NEXT_PUBLIC_LINK_CAMINO_CREDITO` y `NEXT_PUBLIC_LINK_ACOMP_CREDITO` (checkouts con los US$ 17
ya descontados: 70 y 370).

ANTHROPIC_API_KEY · SERENA_MODEL · RENACE_CODES · NEXT_PUBLIC_LINK_CAMINO · NEXT_PUBLIC_LINK_ACOMP · NEXT_PUBLIC_LINK_INTEGRAL · NEXT_PUBLIC_LINK_EXTENSION · NEXT_PUBLIC_LINK_RENACIDA (checkouts de GHL; sin link, la app deriva a WhatsApp).

## Idioma
La app se adapta al país elegido en el onboarding: voseo (AR/UY) o neutro (resto de LATAM) — motor `habla()`/`neutraliza()` en lib/voz.js. Serena también responde en el dialecto de ella. Los textos firmados por Sol quedan en su voz.

## Producción
- Guard anti-traductor del navegador (lib/domGuard.js) + `translate="no"`: evita el crash removeChild de Google Translate.
- Pantalla de error amorosa (app/error.js): nunca más "Application error" blanco.
- Serena: crisis con criterio (no escala cansancio; nunca sugiere daño; nunca da teléfonos).
- Progreso local (localStorage) con migración automática entre versiones.

## Cambios de la v26
1. Alta automática por webhook de GHL + link de acceso firmado (arriba).
2. Los textos de la usuaria dicen **semana**, no "mes" (se mantiene la metáfora de los 9 meses de gestación y la membresía mensual RENACIDA).
3. La barra de navegación aparece en todas las pantallas de sesión (se sumó a Graduación y Respirar; queda afuera de acceso, onboarding y del ritual a pantalla completa).
4. `/crecer` con la escalera real: El Camino US$ 87 y Acompañada US$ 387 (US$ 70 y US$ 370 para quien ya pagó la Semana 1). Integral salió de la escalera.
5. El plan Semana 1 desbloquea además la primera clase de la Luna 2, de regalo. El paywall aparece recién después de esa clase.

## Rama `arreglos-dic` (4 dic 2026): lista para pautar
1. **`/empezar`**: página pública de venta para quien llega desde el anuncio. Lleva al pago de la Semana 1
   (`NEXT_PUBLIC_LINK_SEMANA1`; si falta, usa el pago de GHL). Voseo en Argentina y Uruguay, neutro en el resto.
   Falta de Sol: su foto, su historia y testimonios (hoy la página no los inventa).
2. **Píxel de Meta** (`lib/pixel.js`): se enciende al cargar `NEXT_PUBLIC_META_PIXEL_ID` en Vercel. Solo en `/empezar`:
   PageView, ViewContent e InitiateCheckout. La compra se avisa desde la página de gracias de GHL.
3. **Promesa única**: nueve semanas de programa, sesiones de 15 a 30 minutos, doce semanas de acceso.
   Se corrigió la pantalla vieja de `/login` (decía 12 semanas y 10 minutos).
4. **Enlaces de mejora**: cargados en Vercel el 4 dic (`NEXT_PUBLIC_LINK_CAMINO`, `_CAMINO_CREDITO`, `_ACOMP`,
   `_ACOMP_CREDITO`). Toman efecto con el próximo despliegue de producción.

## Lo único pendiente técnico: Supabase
Progreso en la nube + memoria de Serena + validación de códigos de un solo uso. Todo lo demás es funcional hoy.

## Contenido pendiente de Sol
Texto exacto del módulo 10 (cierre) · preguntas exactas de sus encuestas GHL (hoy: la rueda inicial de 9 áreas cumple ese rol) · su historia para los reels.

## Editar contenido
lib/programa.js (módulos, videos, textos) · lib/semanas.js (el plan de 54) · lib/vida.js (áreas y meditaciones) · lib/quiz.js (preguntas por clase).
