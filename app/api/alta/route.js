// Alta automática desde el pago (webhook del workflow de GHL).
// Recibe email + nombre + producto, resuelve el plan y devuelve el link de acceso firmado.
// No hay base de datos: el link firmado es la credencial. Sin contraseñas.
import { crearToken, planDeProducto, PLANES } from "@/lib/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(data, status = 200) {
  return Response.json(data, { status });
}

export async function POST(req) {
  const secreto = process.env.RENACE_SECRET;
  const clave = process.env.RENACE_WEBHOOK_KEY;

  if (!secreto || !clave) {
    return json({ ok: false, error: "El endpoint no está configurado (faltan RENACE_SECRET y/o RENACE_WEBHOOK_KEY)." }, 500);
  }
  if (req.headers.get("x-api-key") !== clave) {
    return json({ ok: false, error: "No autorizado." }, 401);
  }

  let body = {};
  try { body = await req.json(); } catch {}

  const email = String(body.email || "").trim().toLowerCase();
  const nombre = String(body.nombre || body.name || body.first_name || "").trim();
  const producto = String(body.producto || body.product || "").trim();
  const planPedido = String(body.plan || "").trim().toLowerCase();

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ ok: false, error: "Falta un email válido." }, 422);
  }

  const plan = PLANES.includes(planPedido) ? planPedido : planDeProducto(producto);
  if (!plan) {
    return json({
      ok: false,
      error: `No pude reconocer el plan del producto "${producto}". Envía 17, 87 o 387 en el campo producto, o el plan exacto (semana1 / camino / acompanada).`,
    }, 422);
  }

  const token = crearToken({ email, nombre, plan }, secreto);
  const base = (process.env.NEXT_PUBLIC_APP_URL || new URL(req.url).origin).replace(/\/+$/, "");
  const url = `${base}/acceso?t=${token}`;

  return json({ ok: true, plan, email, nombre, url, link: url, acceso_link: url });
}

// Sonda para probar desde el navegador que el endpoint está vivo (no da de alta a nadie).
export async function GET() {
  const listo = !!(process.env.RENACE_SECRET && process.env.RENACE_WEBHOOK_KEY);
  return json({ ok: true, servicio: "alta", configurado: listo });
}
