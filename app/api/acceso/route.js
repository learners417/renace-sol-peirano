// Valida el acceso. Dos caminos:
//  1) token firmado del link que le llegó al pagar (alta automática)
//  2) código con prefijo -> plan (códigos de fundadoras, upgrades manuales)
import { verificarToken } from "@/lib/token";

export const runtime = "nodejs";

const PREFIJOS = { "CAMINO-": "camino", "ACOMP-": "acompanada", "INTEGRAL-": "integral", "SEMANA1-": "semana1", "EXTENSION-": "extension", "RENACIDA-": "renacida" };

export async function POST(req) {
  let body = {};
  try { body = await req.json(); } catch {}

  // --- 1) link de acceso firmado ---
  const token = (body.token || "").trim();
  if (token) {
    const secreto = process.env.RENACE_SECRET;
    if (!secreto) return Response.json({ ok: false, error: "El acceso por link no está configurado todavía. Escríbele a Sol por WhatsApp." }, { status: 200 });
    const d = verificarToken(token, secreto);
    if (!d) return Response.json({ ok: false, error: "Ese enlace no es válido. Escríbele a Sol por WhatsApp y te lo enviamos de nuevo." }, { status: 200 });
    if (d.vencido) return Response.json({ ok: false, error: "Ese enlace ya venció. Escríbele a Sol por WhatsApp y te enviamos uno nuevo." }, { status: 200 });
    return Response.json({ ok: true, plan: d.plan, email: d.email, nombre: d.nombre });
  }

  // --- 2) código con prefijo ---
  const codigo = (body.codigo || "").trim().toUpperCase();

  const extra = (process.env.RENACE_CODES || "")
    .split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
  const prefijos = { ...PREFIJOS };
  extra.forEach((p) => { if (!p.endsWith("-")) p += "-"; if (!prefijos[p]) prefijos[p] = p.replace("-", "").toLowerCase(); });

  const hit = Object.keys(prefijos).find((p) => codigo.startsWith(p));
  if (!hit) return Response.json({ ok: false, error: "Ese código no es válido. Revísalo o escríbele a Sol por WhatsApp." }, { status: 200 });
  return Response.json({ ok: true, plan: prefijos[hit] });
}
