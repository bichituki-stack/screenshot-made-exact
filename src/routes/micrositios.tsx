import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/micrositios")({
  head: () => pageHead("micrositios"),
  component: Page,
});
function Page() {
  return <InteriorPage page="micrositios" />;
}
