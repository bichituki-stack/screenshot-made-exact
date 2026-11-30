import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/fidelizacion")({
  head: () => pageHead("fidelizacion"),
  component: Page,
});
function Page() {
  return <InteriorPage page="fidelizacion" />;
}
