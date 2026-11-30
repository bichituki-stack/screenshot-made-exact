import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/reforma-laboral")({
  head: () => pageHead("reforma-laboral"),
  component: Page,
});
function Page() {
  return <InteriorPage page="reforma-laboral" />;
}
