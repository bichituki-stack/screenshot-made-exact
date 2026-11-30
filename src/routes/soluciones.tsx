import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/soluciones")({
  head: () => pageHead("soluciones"),
  component: Page,
});
function Page() {
  return <InteriorPage page="soluciones" />;
}
