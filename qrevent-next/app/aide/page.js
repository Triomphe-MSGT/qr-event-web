import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { SITE } from "@/lib/site";
import { IconMail, IconChat } from "@/components/Icons";

export const metadata = {
  title: "Aide et questions fréquentes",
  description: "Billets, paiement Mobile Money, installation et organisation d'événements : toutes les réponses sur QR-Event.",
};

export default function AidePage() {
  return (
    <>
      <PageHero
        photo="techMeeting"
        alt="Équipe réunie autour d'une table avec des ordinateurs portables"
        title="Comment pouvons-nous vous aider ?"
        text="Billets, paiement, installation ou organisation : les réponses sont ci-dessous."
      />

      <section className="section">
        <div className="container container--narrow">
          <Faq showGroupTitles />
        </div>
      </section>

      <section className="section section--mist" id="contact">
        <div className="container container--narrow center">
          <h2 className="h2">Toujours une question ?</h2>
          <p className="lead">Écrivez-nous, nous vous répondons rapidement.</p>
          <div className="contact-row">
            <a className="contact-card" href={`https://wa.me/${SITE.whatsapp}`}>
              <IconChat />
              <strong>WhatsApp</strong>
              <span>Réponse rapide en journée</span>
            </a>
            <a className="contact-card" href={`mailto:${SITE.email}`}>
              <IconMail />
              <strong>E-mail</strong>
              <span>{SITE.email}</span>
            </a>
          </div>
        </div>
      </section>

      <CtaBand photo="nightDrummer" />
    </>
  );
}
