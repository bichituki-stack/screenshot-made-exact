import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/restaurantes")({
  head: () => pageHead("restaurantes"),
  component: Page,
});
function Page() {
  return <InteriorPage page="restaurantes" />;
}
