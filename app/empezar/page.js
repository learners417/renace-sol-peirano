"use client";
// Página pública de venta: a donde llega una mamá desde el anuncio.
// No importa lib/programa.js a propósito: así los enlaces de las clases no viajan en una página abierta.
// Las pantallas de public/venta son capturas reales de la app con datos de demostración.
import { useEffect, useState } from "react";
import { cargarPixel, evento } from "@/lib/pixel";
import s from "./venta.module.css";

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

function Boton({ texto, lugar }) {
  return (
    <a className="btn btn-primary btn-lg" href={PAGO}
      onClick={() => evento("InitiateCheckout", { content_name: "Semana 1", value: 17, currency: "USD", lugar })}
      style={{ display: "block", width: "100%", textAlign: "center", textDecoration: "none" }}>
      {texto}
    </a>
  );
}

function Telefono({ src, alt, pronto }) {
  return (
    <div className={s.telefono}>
      <img src={src} alt={alt} width="560" height="1120" loading={pronto ? "eager" : "lazy"} decoding="async" />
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
  // null hasta saber de dónde escribe: así no se bajan las dos versiones de cada pantalla.
  const [vos, setVos] = useState(null);
  const [barra, setBarra] = useState(false);

  useEffect(() => {
    setVos(esVoseo());
    cargarPixel();
    evento("ViewContent", { content_name: "Semana 1", value: 17, currency: "USD" });
    const alBajar = () => setBarra(window.scrollY > 620);
    alBajar();
    window.addEventListener("scroll", alBajar, { passive: true });
    return () => window.removeEventListener("scroll", alBajar);
  }, []);

  const v = (conVos, conTu) => (vos ? conVos : conTu);
  const foto = (nombre) => (vos === null ? undefined : `/venta/${nombre}-${vos ? "vos" : "tu"}.webp`);
  const cta = "Empezar la Semana 1 · US$ 17";

  const dias = [
    ["Tu clase", "Cómo funciona tu mente, explicado simple, en video con Sol."],
    ["Tu clase", "Por qué tu mente no es tu enemiga y cómo dejar de pelearle."],
    ["Tu meditación", "Guiada y grabada por Sol. Queda guardada para cuando la necesites."],
    [v("Lo llevás a tu casa", "Lo llevas a tu casa"), v("Atrapás un pensamiento que se repite y lo anotás. Sin pantalla.", "Atrapas un pensamiento que se repite y lo anotas. Sin pantalla.")],
    ["Tu primer cambio", v("Registrás lo que ya se movió y lo ves en tu rueda.", "Registras lo que ya se movió y lo ves en tu rueda.")],
    [v("Cerrás tu semana", "Cierras tu semana"), v("Tu primera luna completa.", "Tu primera luna completa.")],
  ];

  return (
    <div className="app" style={{ paddingTop: 34, paddingBottom: 110 }}>

      <header className="center">
        <div className="eyebrow">El Camino R.E.N.A.C.E. · Sol Peirano</div>
        <h1 className={s.h1hero} style={{ marginTop: 14 }}>
          Tardaste nueve meses en gestar a tu hijo. <em>{v("En nueve semanas volvés a vos.", "En nueve semanas vuelves a ti.")}</em>
        </h1>
        <p className="lead" style={{ marginTop: 14 }}>Un programa en tu teléfono para mamás que llegan al final del día sin resto.</p>
        <div className={s.hechos}>
          <span>15 a 30 min por día</span>
          <span>A tu ritmo</span>
          <span>Sin suscripción</span>
        </div>
        <div style={{ marginTop: 20 }}><Boton texto={cta} lugar="arriba" /></div>
        <div className={s.escena}>
          <div className={s.principal}><Telefono src={foto("hoy")} alt="La pantalla de hoy en la app, con la sesión del día" pronto /></div>
        </div>
      </header>

      <section className={s.seccion}>
        <div className="eyebrow">Hay días así</div>
        <div className="card stack" style={{ padding: 22, marginTop: 12 }}>
          <p>{v("El día termina y no queda nada para vos.", "El día termina y no queda nada para ti.")}</p>
          <p>Sale un grito que no querías dar. Después llega la culpa.</p>
          <p>{v("Estás para todos, menos para vos.", "Estás para todos, menos para ti.")}</p>
        </div>
        <p className="serif-quote center" style={{ padding: "22px 6px 4px", fontSize: "1.8rem" }}>«La culpa no educa, solo pesa.»</p>
        <p className="tiny center">Sol Peirano</p>
        <p className="muted" style={{ marginTop: 18 }}>{v(
          "No te falta amor ni te faltan ganas. Te falta un camino corto y claro para volver a tu eje, y alguien que te acompañe mientras lo caminás.",
          "No te falta amor ni te faltan ganas. Te falta un camino corto y claro para volver a tu eje, y alguien que te acompañe mientras lo caminas.")}</p>
      </section>

      <section className={s.seccion}>
        <div className="eyebrow">Por dentro</div>
        <h2 className={s.titulo}>{v("Abrís y ya sabés ", "Abres y ya sabes ")}<em>qué toca hoy</em></h2>
        <div className={s.riel}>
          <article className={s.pantalla}>
            <Telefono src={foto("ritual")} alt="El comienzo de la sesión: cómo llegas hoy" />
            <h3>{v("Primero, cómo llegás", "Primero, cómo llegas")}</h3>
            <p>Cada sesión empieza por vos, no por la tarea.</p>
          </article>
          <article className={s.pantalla}>
            <Telefono src={foto("serena")} alt="Serena, la compañera con inteligencia artificial" />
            <h3>Serena, a cualquier hora</h3>
            <p>Una compañera con inteligencia artificial que responde con el método de Sol.</p>
          </article>
          <article className={s.pantalla}>
            <Telefono src={foto("respirar")} alt="Respiraciones guiadas según el momento" />
            <h3>Para el momento difícil</h3>
            <p>Respiraciones guiadas según lo que te pasa, desde un minuto.</p>
          </article>
          <article className={s.pantalla}>
            <Telefono src={foto("rueda")} alt="La rueda de la vida y el registro de logros" />
            <h3>Tu cambio se ve</h3>
            <p>Tu rueda de la vida crece con lo que cambia de verdad.</p>
          </article>
        </div>
        <p className={s.pista}>{v("Deslizá para ver más →", "Desliza para ver más →")}</p>
      </section>

      <section className={s.seccion}>
        <div className="eyebrow">Tu primera semana</div>
        <h2 className={s.titulo}>Seis días. <em>El domingo es libre.</em></h2>
        <ol className={s.dias}>
          {dias.map(([titulo, texto], i) => (
            <li key={i} className={s.dia}>
              <div className={s.numero}>{i + 1}</div>
              <div><b>{titulo}</b><span>{texto}</span></div>
            </li>
          ))}
          <li className={`${s.dia} ${s.libre}`}>
            <div className={s.numero}>7</div>
            <div><b>Descanso</b><span>También es parte del camino.</span></div>
          </li>
        </ol>
      </section>

      <section className={s.seccion}>
        <div className="eyebrow">Quién te acompaña</div>
        <div className={s.retrato}>
          <img src="/venta/sol.webp" alt="Sol Peirano sentada en un almohadón de meditación" width="920" height="1150" loading="lazy" decoding="async" />
        </div>
        <div className={s.firma}>Sol Peirano</div>
        <p className="muted" style={{ marginTop: 6 }}>Psicóloga social y coach especializada en bioneurocoaching. También es odontóloga.</p>
        <p style={{ marginTop: 10 }}>Las clases y las meditaciones del programa son suyas. En los planes completos, además, la ves en vivo en encuentros grupales.</p>
      </section>

      <section className={s.seccion}>
        <div className="eyebrow">Para empezar</div>
        <div className="card card-oro" style={{ padding: 24, marginTop: 12 }}>
          <div className="between" style={{ alignItems: "flex-end" }}>
            <h2 className={s.titulo} style={{ margin: 0 }}>Semana 1</h2>
            <span className={s.precio}>US$ 17</span>
          </div>
          <ul className={s.lista} style={{ marginTop: 14 }}>
            <li>Tus seis sesiones, con sus clases y su meditación</li>
            <li>Serena, las respiraciones y tu rueda de la vida</li>
            <li>De regalo, la primera clase de la segunda luna</li>
            <li>{v("Si seguís esa semana, los US$ 17 se descuentan", "Si sigues esa semana, los US$ 17 se descuentan")}</li>
          </ul>
          <div style={{ paddingTop: 16 }}><Boton texto="Empezar por US$ 17" lugar="oferta" /></div>
          <p className="tiny center" style={{ marginTop: 12 }}>{v(
            "Pago único. Te llega un correo con tu enlace personal: lo tocás y entrás, sin contraseña.",
            "Pago único. Te llega un correo con tu enlace personal: lo tocas y entras, sin contraseña.")}</p>
        </div>

        <div className="card stack" style={{ padding: 20, marginTop: 14 }}>
          <div style={{ fontWeight: 800 }}>{v("Después, si querés seguir", "Después, si quieres seguir")}</div>
          <p className="muted"><b>El Camino completo, US$ 87</b> (US$ 70 con tu descuento). Las nueve lunas a tu ritmo, más dos encuentros grupales en vivo con Sol.</p>
          <p className="muted"><b>Acompañada, US$ 387</b> (US$ 370 con tu descuento). Todo El Camino, más encuentros grupales en vivo con Sol cada 15 días durante tres meses.</p>
        </div>
        <p className="tiny" style={{ marginTop: 18 }}>El recorrido completo, 27 clases en video</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {RECORRIDO.map((n) => <span key={n} className="pill pill-luna">{n}</span>)}
        </div>
      </section>

      <section className={`${s.seccion} stack`}>
        <div className="eyebrow">Preguntas</div>
        <Pregunta q="¿Tengo que descargar algo?">{v(
          "No. Se abre en el navegador de tu teléfono y la podés dejar en la pantalla de inicio, como una app.",
          "No. Se abre en el navegador de tu teléfono y la puedes dejar en la pantalla de inicio, como una app.")}</Pregunta>
        <Pregunta q="¿Cuánto tiempo necesito?">Entre 15 y 30 minutos por día, seis días por semana. El programa dura nueve semanas y el acceso queda abierto doce, por si alguna semana se complica.</Pregunta>
        <Pregunta q="¿Y si un día no puedo?">{v(
          "No perdés nada. Tu camino te espera donde lo dejaste.",
          "No pierdes nada. Tu camino te espera donde lo dejaste.")}</Pregunta>
        <Pregunta q="¿Y si no tengo cuenta de PayPal?">{v(
          "No hace falta. En el pago elegís PayPal, escribís tu correo y pagás con tarjeta de crédito o débito, sin crear una cuenta.",
          "No hace falta. En el pago eliges PayPal, escribes tu correo y pagas con tarjeta de crédito o débito, sin crear una cuenta.")}</Pregunta>
        <Pregunta q="¿Qué pasa cuando termina la Semana 1?">{v(
          "Elegís si seguís. La app te muestra las dos opciones y lo que ya pagaste se descuenta.",
          "Eliges si sigues. La app te muestra las dos opciones y lo que ya pagaste se descuenta.")}</Pregunta>
        <Pregunta q="¿Reemplaza una terapia?">No. Es un programa educativo de bienestar emocional y no reemplaza el acompañamiento de un profesional de la salud.</Pregunta>
      </section>

      <section className={`${s.seccion} center`}>
        <h2 className={s.titulo}><em>{v("Nueve lunas para volver a vos.", "Nueve lunas para volver a ti.")}</em></h2>
        <div style={{ marginTop: 18 }}><Boton texto={cta} lugar="cierre" /></div>
      </section>

      <footer className="tiny center" style={{ marginTop: 48 }}>
        © 2026 Sol Peirano. El Camino R.E.N.A.C.E. es un programa educativo de bienestar emocional y no reemplaza el acompañamiento de un profesional de la salud.
      </footer>

      <div className={`${s.barra} ${barra ? s.barraVisible : ""}`}>
        <div className={s.barraDentro}>
          <div><b>Semana 1 · US$ 17</b><small>Pago único</small></div>
          <a className={s.barraBoton} href={PAGO}
            onClick={() => evento("InitiateCheckout", { content_name: "Semana 1", value: 17, currency: "USD", lugar: "barra" })}>Empezar</a>
        </div>
      </div>
    </div>
  );
}
