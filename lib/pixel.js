// Píxel de Meta, solo para la página pública de venta (/empezar).
// No se carga dentro de la app: lo que una mamá hace adentro no se le manda a Meta.
// Se enciende cuando existe NEXT_PUBLIC_META_PIXEL_ID en Vercel; sin esa variable no hace nada.
export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

export function cargarPixel() {
  if (!PIXEL_ID || typeof window === "undefined" || window.fbq) return;
  /* eslint-disable */
  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */
  window.fbq("init", PIXEL_ID);
  window.fbq("track", "PageView");
}

export function evento(nombre, datos) {
  if (typeof window !== "undefined" && window.fbq) window.fbq("track", nombre, datos || {});
}
