import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/acerca/pages";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ACERCA | Checador para el trabajo real" },
      {
        name: "description",
        content:
          "Conoce Checador Acerca: una próxima solución de asistencia para constructoras y negocios mexicanos. Explora el prototipo de jornadas y registro offline.",
      },
      { property: "og:title", content: "ACERCA | Checador para el trabajo real" },
      {
        property: "og:description",
        content:
          "Tu equipo se mueve. Tu control de asistencia también debería. Conoce la propuesta de Checador Acerca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
