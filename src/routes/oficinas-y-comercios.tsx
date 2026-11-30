import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/oficinas-y-comercios")({
  head: () => pageHead("oficinas-y-comercios"),
  component: Page,
});
function Page() {
  return <InteriorPage page="oficinas-y-comercios" />;
}
