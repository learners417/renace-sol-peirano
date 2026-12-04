export const metadata = {
  title: "El Camino R.E.N.A.C.E. · Nueve semanas para volver a vos",
  description: "Un programa en tu teléfono para mamás, de Sol Peirano. Una sesión corta por día. Empezá la Semana 1 por US$ 17.",
  openGraph: {
    title: "Tardaste nueve meses en gestar a tu hijo. En nueve semanas volvés a vos.",
    description: "El Camino R.E.N.A.C.E., un programa de Sol Peirano para mamás. Empezá la Semana 1 por US$ 17.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
    locale: "es_AR",
  },
};

export default function EmpezarLayout({ children }) {
  return children;
}
