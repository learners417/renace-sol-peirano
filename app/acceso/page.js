"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { login, getUser, actualizarPlan, getOnboarding, getPais } from "@/lib/estado";
import { Luna } from "@/components/Luna";
import { habla } from "@/lib/voz";

export default function Acceso() {
  const pais = getPais();
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [codigo, setCodigo] = useState("");
  const [err, setErr] = useState("");
  const [cargando, setCargando] = useState(false);
  // link de acceso: "activando" mientras valida | {plan,email} si hay que pedir el nombre
  const [link, setLink] = useState(null);

  function entrarConPlan(plan, nom, email) {
    // Si ya estaba adentro (ej.: compró la Semana 1 y ahora el programa), sube el plan y conserva su avance.
    if (getUser()) actualizarPlan(plan);
    else login(nom, email || "", plan);
    router.replace(getOnboarding() ? "/hoy" : "/onboarding");
  }

  // ¿Vino por el link que le llegó al pagar? -> entra sola, sin código.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("t");
    if (!t) return;
    setLink("activando");
    (async () => {
      try {
        const r = await fetch("/api/acceso", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token: t }) });
        const d = await r.json();
        if (!d.ok) { setErr(d.error || "Ese enlace no es válido."); setLink(null); return; }
        if (d.nombre) { entrarConPlan(d.plan, d.nombre, d.email); return; }
        setLink({ plan: d.plan, email: d.email || "" });
      } catch {
        setErr(habla(pais, "No pudimos validar tu enlace ahora. Probá de nuevo en un minuto."));
        setLink(null);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function entrar() {
    if (!nombre.trim()) { setErr("Escribe tu nombre"); return; }
    if (link && link !== "activando") { entrarConPlan(link.plan, nombre.trim(), link.email); return; }
    if (!codigo.trim()) { setErr("Escribe tu código de acceso"); return; }
    setCargando(true); setErr("");
    try {
      const r = await fetch("/api/acceso", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ codigo }) });
      const d = await r.json();
      if (!d.ok) { setErr(d.error || "Código inválido"); setCargando(false); return; }
      entrarConPlan(d.plan, nombre.trim(), "");
    } catch { setErr(habla(pais, "No pudimos validar ahora. Probá de nuevo.")); setCargando(false); }
  }

  if (link === "activando") {
    return (
      <div className="app center" style={{ display: "grid", placeItems: "center", minHeight: "100dvh" }}>
        <div className="center stack">
          <div className="luna-hero"><Luna fase={1} size={130} /></div>
          <h1 className="h1" style={{ color: "var(--luna)" }}>Activando tu acceso…</h1>
          <p className="lead">{habla(pais, "Un segundo y entrás.")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app app-pad" style={{ paddingTop: 48 }}>
      <div className="center stack">
        <div className="luna-hero"><Luna fase={1} size={130} /></div>
        <div className="eyebrow">El Camino</div>
        <h1 className="display" style={{ color: "var(--luna)" }}>R.E.N.A.C.E.</h1>
        <p className="lead">{habla(pais, "Nueve lunas para volver a vos.")}</p>
      </div>

      <div className="card stack" style={{ marginTop: 28 }}>
        {link && <p className="tiny" style={{ color: "var(--luna)", fontWeight: 700 }}>{habla(pais, "Tu acceso está listo. Solo falta tu nombre.")}</p>}
        <div>
          <label className="tiny" style={{ fontWeight: 700 }}>{habla(pais, "¿Cómo te llamás?")}</label>
          <input className="field" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" style={{ marginTop: 6 }} />
        </div>
        {!link && (
          <div>
            <label className="tiny" style={{ fontWeight: 700 }}>Tu código de acceso</label>
            <input className="field" value={codigo} onChange={(e) => setCodigo(e.target.value.toUpperCase())} placeholder="CAMINO-…" style={{ marginTop: 6, letterSpacing: ".05em" }} />
          </div>
        )}
        {err && <p className="tiny" style={{ color: "#B4574E" }}>{err}</p>}
        <button className="btn btn-primary btn-lg" onClick={entrar} disabled={cargando}>
          {cargando ? "Entrando…" : "Comenzar mi camino"}
        </button>
      </div>
      <p className="tiny center" style={{ marginTop: 16 }}>Un programa de Sol Peirano · Ingeniería emocional para madres</p>
    </div>
  );
}
