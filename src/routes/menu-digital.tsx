import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/menu-digital")({
  head: () => pageHead("menu-digital"),
  component: Page,
});
function Page() {
  return <InteriorPage page="menu-digital" />;
}
