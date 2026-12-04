"use client";
// Página pública de venta: a donde llega una mamá desde el anuncio.
// No importa lib/programa.js a propósito: así los enlaces de las clases no viajan en una página abierta.
import { useEffect, useState } from "react";
import { cargarPixel, evento } from "@/lib/pixel";

const PAGO = process.env.NEXT_PUBLIC_LINK_SEMANA1 || "https://sol.ingenieriabioemocional.com/checkout-semana1";

const RECORRIDO = [
  "Tu mente", "Emociones y creencias", "Nuestra personalidad", "Pareja y comunicación familiar",
  "Sanar el pasado", "Crianza efectiva y respetuosa", "Tu salud física", "Confiar en la vida",
  "Las leyes universales", "Integración y cierre",
];

// Voseo para Argentina y Uruguay; español neutro para el resto.
function esVoseo() {
  try {
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const idioma = (navigator.language || "").toLowerCase();
    // Chrome suele informar los nombres viejos (America/Buenos_Aires, America/Cordoba…), no America/Argentina/…
    return /Argentina|Buenos_Aires|Cordoba|Rosario|Catamarca|Jujuy|Mendoza|Montevideo/.test(zona) || /-(ar|uy)$/.test(idioma);
  } catch { return false; }
}

// Dibujo propio de esta página: un disco lila con la parte iluminada según la fase (0 a 1).
function Lunita({ fase = 0.5, size = 30, luz = "#7E6399", fondo = "#E9E0F1" }) {
  const r = 48, c = 50, k = Math.max(0, Math.min(1, fase));
  const rx = (r * Math.abs(1 - 2 * k)).toFixed(2), giro = k <= 0.5 ? 0 : 1;
  const d = `M${c},${c - r} A${r},${r} 0 0 1 ${c},${c + r} A${rx},${r} 0 0 ${giro} ${c},${c - r}Z`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ display: "block" }}>
      <circle cx={c} cy={c} r={r} fill={fondo} />
      {k > 0.01 && <path d={d} fill={luz} />}
    </svg>
  );
}

const seccion = { marginTop: 56 };
const fila = { display: "grid", gridTemplateColumns: "28px 1fr", gap: 14, alignItems: "start" };

function Boton({ texto, lugar }) {
  return (
    <a className="btn btn-primary btn-lg" href={PAGO}
      onClick={() => evento("InitiateCheckout", { content_name: "Semana 1", value: 17, currency: "USD", lugar })}
      style={{ display: "block", width: "100%", textAlign: "center", textDecoration: "none" }}>
      {texto}
    </a>
  );
}

function Punto({ titulo, children }) {
  return (
    <div style={fila}>
      <div style={{ paddingTop: 2 }}><Lunita fase={0.72} size={26} /></div>
      <div><div style={{ fontWeight: 800 }}>{titulo}</div><p className="muted" style={{ marginTop: 2 }}>{children}</p></div>
    </div>
  );
}

function Pregunta({ q, children }) {
  return (
    <details className="card" style={{ padding: "16px 18px" }}>
      <summary style={{ fontWeight: 800, cursor: "pointer" }}>{q}</summary>
      <p className="muted" style={{ marginTop: 10 }}>{children}</p>
    </details>
  );
}

export default function Empezar() {
  const [vos, setVos] = useState(false);
  useEffect(() => {
    setVos(esVoseo());
    cargarPixel();
    evento("ViewContent", { content_name: "Semana 1", value: 17, currency: "USD" });
  }, []);
  const v = (conVos, conTu) => (vos ? conVos : conTu);
  const cta = "Empezar la Semana 1 · US$ 17";

  return (
    <div className="app" style={{ paddingTop: 36, paddingBottom: 72 }}>

      <header className="center stack">
        <div className="luna-hero"><Lunita fase={0.66} size={124} /></div>
        <div className="eyebrow">El Camino R.E.N.A.C.E. · Sol Peirano</div>
        <h1 className="h1" style={{ fontSize: "2.05rem" }}>
          Tardaste nueve meses en gestar a tu hijo. <span style={{ color: "var(--luna)", fontStyle: "italic" }}>{v("En nueve semanas volvés a vos.", "En nueve semanas vuelves a ti.")}</span>
        </h1>
        <p className="lead">Un programa en tu teléfono para mamás que llegan al final del día sin resto. Una sesión corta por día, a tu ritmo, con el método de Sol.</p>
        <div style={{ paddingTop: 8 }}><Boton texto={cta} lugar="arriba" /></div>
        <p className="tiny">{v("Pago único, sin suscripción. Entrás hoy mismo.", "Pago único, sin suscripción. Entras hoy mismo.")}</p>
      </header>

      <section style={seccion} className="stack">
        <div className="eyebrow">Hay días así</div>
        <div className="card stack" style={{ padding: 22 }}>
          <p>{v("El día termina y no queda nada para vos.", "El día termina y no queda nada para ti.")}</p>
          <p>Sale un grito que no querías dar. Después llega la culpa.</p>
          <p>{v("Estás para todos, menos para vos.", "Estás para todos, menos para ti.")}</p>
        </div>
        <p className="serif-quote center" style={{ padding: "10px 6px 0" }}>«La culpa no educa, solo pesa.»</p>
        <p className="tiny center">Sol Peirano</p>
        <p className="muted">{v(
          "No te falta amor ni te faltan ganas. Te falta un camino corto y claro para volver a tu eje, y alguien que te acompañe mientras lo caminás.",
          "No te falta amor ni te faltan ganas. Te falta un camino corto y claro para volver a tu eje, y alguien que te acompañe mientras lo caminas.")}</p>
      </section>

      <section style={seccion} className="stack">
        <div className="eyebrow">Cómo funciona</div>
        <h2 className="h1">Una sesión por día, una luna por semana</h2>
        <div className="card stack" style={{ padding: 22 }}>
          <Punto titulo="Hoy, un solo botón">{v(
            "Abrís la app y está tu sesión del día. Entre 15 y 30 minutos, seis días por semana. El domingo es libre.",
            "Abres la app y está tu sesión del día. Entre 15 y 30 minutos, seis días por semana. El domingo es libre.")}</Punto>
          <Punto titulo="Cada semana, una luna">Clases, una práctica y un registro de lo que cambió. Al cerrar la semana, tu luna se completa.</Punto>
          <Punto titulo="Tu cambio se ve">{v(
            "Al empezar marcás cómo está cada área de tu vida, del 1 al 10. A lo largo del camino la ves crecer.",
            "Al empezar marcas cómo está cada área de tu vida, del 1 al 10. A lo largo del camino la ves crecer.")}</Punto>
        </div>
      </section>

      <section style={seccion} className="stack">
        <div className="eyebrow">Lo que hay adentro</div>
        <div className="card card-luna stack" style={{ padding: 22 }}>
          <Punto titulo="27 clases en video con Sol">Su método completo, en partes cortas.</Punto>
          <Punto titulo="Serena, a cualquier hora">{v(
            "Le escribís a las tres de la mañana y te responde con el método de Sol.",
            "Le escribes a las tres de la mañana y te responde con el método de Sol.")}</Punto>
          <Punto titulo="Meditaciones guiadas">Tu práctica de cada semana.</Punto>
          <Punto titulo="Tu diario y tu rueda de la vida">Para registrar los cambios reales, no solo lo que viste.</Punto>
          <Punto titulo="Un botón para los momentos de desborde">Una respiración guiada, siempre a mano.</Punto>
        </div>
        <p className="tiny" style={{ paddingTop: 6 }}>El recorrido completo</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {RECORRIDO.map((n) => <span key={n} className="pill pill-luna">{n}</span>)}
        </div>
      </section>

      <section style={seccion} className="stack">
        <div className="eyebrow">Para empezar</div>
        <div className="card card-oro stack" style={{ padding: 24 }}>
          <div className="between"><h2 className="h1">Semana 1</h2><span className="h1 num" style={{ color: "#A8842F" }}>US$ 17</span></div>
          <Punto titulo="Tu primera semana completa">Seis sesiones, con sus clases y su práctica.</Punto>
          <Punto titulo="Serena, las meditaciones y tu rueda de la vida">Desde el primer día.</Punto>
          <Punto titulo="De regalo">La primera clase de la segunda luna.</Punto>
          <Punto titulo={v("Si seguís, se descuentan", "Si sigues, se descuentan")}>{v(
            "Tus US$ 17 se restan del programa completo si seguís esa misma semana.",
            "Tus US$ 17 se restan del programa completo si sigues esa misma semana.")}</Punto>
          <div style={{ paddingTop: 6 }}><Boton texto="Empezar por US$ 17" lugar="oferta" /></div>
          <p className="tiny center">{v(
            "Al pagar te llega un correo con tu enlace personal. Lo tocás y entrás, sin contraseña.",
            "Al pagar te llega un correo con tu enlace personal. Lo tocas y entras, sin contraseña.")}</p>
        </div>
        <div className="card stack" style={{ padding: 20 }}>
          <div style={{ fontWeight: 800 }}>{v("Después, si querés seguir", "Después, si quieres seguir")}</div>
          <p className="muted"><b>El Camino completo, US$ 87</b> (US$ 70 con tu descuento). Las nueve lunas a tu ritmo, más dos encuentros grupales en vivo con Sol.</p>
          <p className="muted"><b>Acompañada, US$ 387</b> (US$ 370 con tu descuento). Todo El Camino, más encuentros grupales en vivo con Sol cada 15 días durante tres meses.</p>
        </div>
      </section>

      <section style={seccion} className="stack">
        <div className="eyebrow">Preguntas</div>
        <Pregunta q="¿Tengo que descargar algo?">{v(
          "No. Se abre en el navegador de tu teléfono y la podés dejar en la pantalla de inicio, como una app.",
          "No. Se abre en el navegador de tu teléfono y la puedes dejar en la pantalla de inicio, como una app.")}</Pregunta>
        <Pregunta q="¿Cuánto tiempo necesito?">Entre 15 y 30 minutos por día, seis días por semana. El programa dura nueve semanas y el acceso queda abierto doce, por si alguna semana se complica.</Pregunta>
        <Pregunta q="¿Y si no tengo cuenta de PayPal?">{v(
          "No hace falta. En el pago elegís PayPal, escribís tu correo y pagás con tarjeta de crédito o débito, sin crear una cuenta.",
          "No hace falta. En el pago eliges PayPal, escribes tu correo y pagas con tarjeta de crédito o débito, sin crear una cuenta.")}</Pregunta>
        <Pregunta q="¿Qué pasa cuando termina la Semana 1?">{v(
          "Elegís si seguís. La app te muestra las dos opciones y lo que ya pagaste se descuenta.",
          "Eliges si sigues. La app te muestra las dos opciones y lo que ya pagaste se descuenta.")}</Pregunta>
        <Pregunta q="¿Reemplaza una terapia?">No. Es un programa educativo de bienestar emocional y no reemplaza el acompañamiento de un profesional de la salud.</Pregunta>
      </section>

      <section style={seccion} className="center stack">
        <div className="luna-hero"><Lunita fase={1} size={88} luz="#C9A24B" fondo="#FBF4E4" /></div>
        <h2 className="h1" style={{ color: "var(--luna)" }}>{v("Nueve lunas para volver a vos.", "Nueve lunas para volver a ti.")}</h2>
        <div style={{ paddingTop: 6 }}><Boton texto={cta} lugar="cierre" /></div>
      </section>

      <footer className="tiny center" style={{ marginTop: 48 }}>
        © 2026 Sol Peirano. El Camino R.E.N.A.C.E. es un programa educativo de bienestar emocional y no reemplaza el acompañamiento de un profesional de la salud.
      </footer>
    </div>
  );
}
