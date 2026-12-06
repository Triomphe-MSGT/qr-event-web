import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";
import Photo from "@/components/Photo";
import { PhoneFrame, ScreenTicket, ScreenEvents } from "@/components/Phones";
import { SITE } from "@/lib/site";
import { IconGlobe, IconCheck } from "@/components/Icons";

export const metadata = {
  title: "Télécharger l'application",
  description: "Installez QR-Event sur Android gratuitement, ou utilisez la version web sur iPhone et ordinateur.",
};

export default function TelechargerPage() {
  return (
    <>
      <section className="dl-hero">
        <Photo name="festivalFireworks" alt="" priority />
        <div className="dl-hero__shade" aria-hidden="true" />
        <div className="container dl-hero__inner">
          <div className="dl-hero__text">
            <h1 className="h1 h1--page">Installez QR-Event sur votre téléphone</h1>
            <p className="page-hero__text">
              Gratuite et en français : événements, paiement Mobile Money et billets QR code au même endroit.
            </p>
            <div className="hero__actions">
              <DownloadButton label="Télécharger pour Android (.apk)" />
            </div>
            <ul className="dl-hero__facts">
              <li><IconCheck width={18} height={18} /> {SITE.androidMin}</li>
              <li><IconCheck width={18} height={18} /> Google Play : bientôt disponible</li>
            </ul>
          </div>
          <div className="dl-hero__phones" aria-hidden="true">
            <PhoneFrame tilt="left" className="phone--back"><ScreenEvents /></PhoneFrame>
            <PhoneFrame tilt="right"><ScreenTicket /></PhoneFrame>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <h2 className="h2">Installer le fichier APK</h2>
            <p className="lead">L'application n'est pas encore sur Google Play. L'installation directe prend une minute.</p>
          </div>
          <ol className="steps steps--four">
            <li className="step">
              <span className="step__n">1</span>
              <h3 className="h3">Téléchargez</h3>
              <p>Appuyez sur le bouton Télécharger depuis votre téléphone Android.</p>
            </li>
            <li className="step">
              <span className="step__n">2</span>
              <h3 className="h3">Ouvrez le fichier</h3>
              <p>Touchez la notification de téléchargement, ou ouvrez le fichier depuis Téléchargements.</p>
            </li>
            <li className="step">
              <span className="step__n">3</span>
              <h3 className="h3">Autorisez l'installation</h3>
              <p>Si Android le demande, autorisez votre navigateur à installer des applications. C'est à faire une seule fois.</p>
            </li>
            <li className="step">
              <span className="step__n">4</span>
              <h3 className="h3">Ouvrez QR-Event</h3>
              <p>Créez votre compte et commencez à explorer les événements.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container options">
          <div className="option-card option-card--accent">
            <h2 className="h3">Android</h2>
            <p>L'application complète : billets, paiement Mobile Money, scanner pour les organisateurs.</p>
            <DownloadButton variant="light" label="Télécharger l'APK" />
          </div>
          <div className="option-card">
            <h2 className="h3">iPhone et ordinateur</h2>
            <p>Utilisez la version web dans votre navigateur, avec le même compte et les mêmes billets.</p>
            <Link href={SITE.webAppPath} className="btn btn--ghost"><IconGlobe width={18} height={18} /> Ouvrir la version web</Link>
          </div>
          <div className="option-card">
            <h2 className="h3">Google Play</h2>
            <p>La publication est en préparation. Les mises à jour se feront alors automatiquement.</p>
            <span className="btn btn--disabled" aria-disabled="true">Bientôt disponible</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow center">
          <h2 className="h2">Un souci pendant l'installation ?</h2>
          <p className="lead">Les réponses aux questions les plus courantes sont dans le centre d'aide.</p>
          <Link href="/aide" className="btn btn--ghost">Ouvrir le centre d'aide</Link>
        </div>
      </section>
    </>
  );
}
