import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/nosotros")({
  head: () => pageHead("nosotros"),
  component: Page,
});
function Page() {
  return <InteriorPage page="nosotros" />;
}
