import Link from "next/link";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import DownloadButton from "@/components/DownloadButton";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import { PhoneFrame, ScreenScanner, Dashboard } from "@/components/Phones";
import { FAQ, SITE } from "@/lib/site";
import {
  IconCalendar, IconTicket, IconPhoneMoney, IconChart, IconScan, IconShield, IconWallet, IconCheck,
} from "@/components/Icons";

export const metadata = {
  title: "Organisateurs",
  description: "Publiez votre événement, vendez vos billets par Mobile Money et scannez les entrées avec votre téléphone.",
};

const FEATURES = [
  { icon: IconCalendar, title: "Publication en quelques minutes", text: "Date, lieu, quartier, description et prix depuis votre téléphone ou votre ordinateur." },
  { icon: IconTicket, title: "Gratuit ou payant", text: "Fixez le prix en FCFA, ou ouvrez l'événement gratuitement sur inscription." },
  { icon: IconPhoneMoney, title: "Paiement Mobile Money", text: "Vos participants paient par Orange Money ou MTN Mobile Money, sans carte bancaire." },
  { icon: IconChart, title: "Ventes en temps réel", text: "Suivez billets vendus, recettes et places restantes dans votre tableau de bord." },
  { icon: IconScan, title: "Scanner intégré", text: "Contrôlez les entrées avec l'application, sans matériel à acheter." },
  { icon: IconShield, title: "Zéro billet en double", text: "Chaque QR code ne passe qu'une fois. Une capture d'écran partagée est refusée." },
];

export default function OrganisateursPage() {
  const orgFaq = FAQ.filter((g) => g.group === "Organisateurs");
  return (
    <>
      <PageHero
        photo="guitarist"
        alt="Guitariste sur scène sous des lumières vertes"
        title="Remplissez votre salle, pas des tableurs"
        text="QR-Event s'occupe de la billetterie, du paiement et du contrôle des entrées. Vous vous occupez du spectacle."
        position="center 20%"
      >
        <div className="hero__actions">
          <DownloadButton label="Créer mon événement" />
          <Link href={SITE.webAppPath} className="btn btn--glass">Ouvrir la version web</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Tout ce qu'il faut pour vendre et accueillir</h2>
            <p className="lead">Pour un concert de 5 000 personnes comme pour un atelier de 30 places.</p>
          </div>
          <div className="feature-grid">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="feature-tile">
                <span className="feature-tile__icon"><Icon /></span>
                <h3 className="h3">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container split">
          <div className="split__text">
            <h2 className="h2">Vos chiffres, en direct</h2>
            <p className="lead">
              Le tableau de bord suit chaque vente et chaque entrée scannée.
              Vous savez combien de personnes sont dans la salle, à tout moment.
            </p>
            <ul className="check-list">
              <li><IconCheck /> Billets vendus et participants inscrits</li>
              <li><IconCheck /> Recettes cumulées</li>
              <li><IconCheck /> Entrées scannées et places restantes</li>
            </ul>
          </div>
          <div className="split__visual">
            <Dashboard />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--reverse">
          <div className="split__text">
            <h2 className="h2">Le jour J, un téléphone suffit</h2>
            <p className="lead">
              Ouvrez le scanner, visez le QR code : l'application confirme le billet en un instant
              et enregistre l'entrée. Pas de liste papier, pas de matériel à louer.
            </p>
            <DownloadButton label="Installer le scanner" />
          </div>
          <div className="split__visual split__visual--glow">
            <PhoneFrame tilt="left"><ScreenScanner /></PhoneFrame>
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container pricing">
          <div className="pricing__photo">
            <Photo name="techMeeting" alt="Équipe d'organisatrices réunie autour d'une table avec des ordinateurs" sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
          <div className="pricing__card">
            <h2 className="h2">Un tarif simple</h2>
            <div className="pricing__rows">
              <div className="pricing__row">
                <span>Publication d'un événement</span><strong>Gratuit</strong>
              </div>
              <div className="pricing__row">
                <span>Événement gratuit</span><strong>Gratuit</strong>
              </div>
              <div className="pricing__row">
                <span>Billet payant vendu</span><strong>{SITE.commission}</strong>
              </div>
            </div>
            <p className="pricing__note">
              <IconWallet width={18} height={18} /> Pas d'abonnement, pas de frais d'installation.
            </p>
            <DownloadButton label="Commencer gratuitement" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="section-head section-head--center">
            <h2 className="h2">Questions des organisateurs</h2>
          </div>
          <Faq groups={orgFaq} />
          <p className="faq-more"><Link href="/aide" className="btn btn--ghost">Toutes les questions</Link></p>
        </div>
      </section>

      <CtaBand
        photo="fans"
        title="Votre prochain événement mérite une salle pleine"
        text="Installez QR-Event, publiez votre événement et partagez le lien avec votre public."
      />
    </>
  );
}
