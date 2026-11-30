import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/preguntas-frecuentes")({
  head: () => pageHead("preguntas-frecuentes"),
  component: Page,
});
function Page() {
  return <InteriorPage page="preguntas-frecuentes" />;
}
