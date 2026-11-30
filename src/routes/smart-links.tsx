import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/smart-links")({
  head: () => pageHead("smart-links"),
  component: Page,
});
function Page() {
  return <InteriorPage page="smart-links" />;
}
