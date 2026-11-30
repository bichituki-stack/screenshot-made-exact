import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage } from "@/components/acerca/pages";
import { pageHead } from "@/data/site";
export const Route = createFileRoute("/resenas-nfc-qr")({
  head: () => pageHead("resenas-nfc-qr"),
  component: Page,
});
function Page() {
  return <InteriorPage page="resenas-nfc-qr" />;
}
