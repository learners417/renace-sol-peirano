// Token de acceso firmado (HMAC-SHA256). Sin base de datos: el link ES la credencial.
// Uso: el webhook de GHL crea el token al cobrar; /acceso lo verifica y abre la app.
import crypto from "crypto";

const b64u = (s) => Buffer.from(s).toString("base64url");
const deB64u = (s) => Buffer.from(s, "base64url").toString("utf8");

export const PLANES = ["semana1", "camino", "acompanada", "integral", "extension", "renacida"];

// Mapa producto -> plan. Primero el override por env (RENACE_PRODUCTOS="nombre=plan,otro=plan").
export function planDeProducto(texto) {
  const s = String(texto || "").trim().toLowerCase();
  if (!s) return null;

  const mapa = String(process.env.RENACE_PRODUCTOS || "")
    .split(",").map((x) => x.trim()).filter(Boolean);
  for (const par of mapa) {
    const [nombre, plan] = par.split("=").map((x) => (x || "").trim());
    if (nombre && plan && PLANES.includes(plan.toLowerCase()) && s.includes(nombre.toLowerCase())) {
      return plan.toLowerCase();
    }
  }

  if (PLANES.includes(s)) return s;
  if (/(^|\D)387(\D|$)/.test(s) || s.includes("acompan") || s.includes("acompañ")) return "acompanada";
  if (/(^|\D)87(\D|$)/.test(s) || s.includes("camino")) return "camino";
  if (/(^|\D)17(\D|$)/.test(s) || s.includes("semana 1") || s.includes("semana1")) return "semana1";
  if (/(^|\D)497(\D|$)/.test(s) || s.includes("integral")) return "integral";
  if (s.includes("extension") || s.includes("extensión")) return "extension";
  if (s.includes("renacida")) return "renacida";
  return null;
}

function firma(payloadB64, secreto) {
  return crypto.createHmac("sha256", secreto).update(payloadB64).digest("base64url");
}

// dias: ventana en la que el link sigue sirviendo (puede volver a tocarlo desde su correo)
export function crearToken({ email, nombre, plan }, secreto, dias = 45) {
  const payload = {
    e: String(email || "").trim().toLowerCase(),
    n: String(nombre || "").trim().slice(0, 60),
    p: plan,
    x: Date.now() + dias * 86400000,
  };
  const b = b64u(JSON.stringify(payload));
  return `${b}.${firma(b, secreto)}`;
}

export function verificarToken(token, secreto) {
  try {
    const [b, s] = String(token || "").split(".");
    if (!b || !s) return null;
    const esperada = firma(b, secreto);
    const a = Buffer.from(s);
    const e = Buffer.from(esperada);
    if (a.length !== e.length || !crypto.timingSafeEqual(a, e)) return null;
    const d = JSON.parse(deB64u(b));
    if (!d.p || !PLANES.includes(d.p)) return null;
    if (!d.x || Date.now() > d.x) return { vencido: true };
    return { email: d.e || "", nombre: d.n || "", plan: d.p };
  } catch {
    return null;
  }
}
