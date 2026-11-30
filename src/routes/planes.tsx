import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/planes")({
  head: () => pageHead("planes"),
  component: Page,
});
function Page() {
  return <InteriorPage page="planes" />;
}
