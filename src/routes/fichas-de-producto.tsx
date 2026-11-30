import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/fichas-de-producto")({
  head: () => pageHead("fichas-de-producto"),
  component: Page,
});
function Page() {
  return <InteriorPage page="fichas-de-producto" />;
}
