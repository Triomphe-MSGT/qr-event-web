import WebApp from "@/components/WebApp";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Application web",
  description: "Utilisez QR-Event directement dans votre navigateur : événements, billets et paiement Mobile Money.",
};

export default function AppPage() {
  return <WebApp src={SITE.webAppUrl} />;
}
