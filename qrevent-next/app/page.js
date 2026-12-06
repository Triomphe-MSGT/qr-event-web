import Link from "next/link";
import { SITE } from "@/lib/site";
import Photo from "@/components/Photo";
import DownloadButton from "@/components/DownloadButton";
import CategoryCarousel from "@/components/CategoryCarousel";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import { PhoneFrame, ScreenEvents, ScreenTicket, ScreenScanner } from "@/components/Phones";
import {
  IconSearch, IconPhoneMoney, IconQr, IconBell, IconMap, IconShield, IconChart, IconScan,
} from "@/components/Icons";

export default function Home() {
  return (
    <>
      {/* Ouverture */}
      <section className="hero">
        <Photo name="heroConcert" alt="Public en concert, mains levées devant une scène éclairée" priority />
        <div className="hero__shade" aria-hidden="true" />
        <div className="container hero__inner">
          <h1 className="h1 hero__title">Tous les événements du Cameroun, dans votre poche</h1>
          <p className="hero__text">
            Concerts, festivals, hackathons, soirées : trouvez une sortie, payez par Mobile Money
            et entrez avec votre billet QR code.
          </p>
          <div className="hero__actions">
            <DownloadButton />
            <Link href="/evenements" className="btn btn--glass">Voir les événements</Link>
          </div>
          <p className="hero__note">Gratuit sur Android. <Link href={SITE.webAppPath} className="hero__link">Version web</Link> pour iPhone et ordinateur.</p>
        </div>
      </section>

      {/* Repères */}
      <section className="facts" aria-label="QR-Event en bref">
        <div className="container facts__grid">
          <div className="fact"><IconMap /><p><strong>Partout au Cameroun</strong> De Douala à Maroua, toutes les villes</p></div>
          <div className="fact"><IconPhoneMoney /><p><strong>Orange Money et MTN MoMo</strong> Paiement depuis votre téléphone</p></div>
          <div className="fact"><IconQr /><p><strong>Un QR code par billet</strong> Impossible à utiliser deux fois</p></div>
        </div>
      </section>

      {/* Découvrir */}
      <section className="section">
        <div className="container split">
          <div className="split__text">
            <h2 className="h2">Trouvez votre prochaine sortie en quelques secondes</h2>
            <p className="lead">
              Tous les événements publiés au Cameroun, réunis dans une seule liste et triés par date.
            </p>
            <ul className="feature-list">
              <li><IconSearch /><div><strong>Recherche et filtres</strong><span>Par mot-clé, par ville, ce week-end ou ce mois-ci.</span></div></li>
              <li><IconMap /><div><strong>Lieu et horaires clairs</strong><span>L'adresse, l'heure et le programme sur une seule page.</span></div></li>
              <li><IconBell /><div><strong>Prix affiché d'avance</strong><span>Gratuit ou payant, le prix est indiqué avant l'achat.</span></div></li>
            </ul>
            <DownloadButton />
          </div>
          <div className="split__visual split__visual--glow">
            <PhoneFrame><ScreenEvents /></PhoneFrame>
          </div>
        </div>
      </section>

      <CategoryCarousel intro="Musique, culture, tech ou gastronomie : il se passe toujours quelque chose près de chez vous." />

      {/* Billet */}
      <section className="section section--mist">
        <div className="container split split--reverse">
          <div className="split__text">
            <h2 className="h2">Votre billet, c'est un QR code</h2>
            <p className="lead">
              Payez par Orange Money ou MTN Mobile Money. Le billet arrive aussitôt dans
              l'onglet Mes billets, prêt à être scanné.
            </p>
            <ul className="feature-list">
              <li><IconPhoneMoney /><div><strong>Paiement Mobile Money</strong><span>Validez sur votre téléphone, sans carte bancaire.</span></div></li>
              <li><IconQr /><div><strong>Rien à imprimer</strong><span>Montrez l'écran à l'entrée, c'est tout.</span></div></li>
              <li><IconShield /><div><strong>Protégé contre la fraude</strong><span>Un billet déjà utilisé est refusé au scan.</span></div></li>
            </ul>
          </div>
          <div className="split__visual">
            <PhoneFrame tilt="left"><ScreenTicket /></PhoneFrame>
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <h2 className="h2">De l'envie à l'entrée en trois étapes</h2>
          </div>
          <ol className="steps">
            <li className="step">
              <span className="step__n">1</span>
              <h3 className="h3">Installez l'application</h3>
              <p>Téléchargez QR-Event sur votre téléphone Android et créez votre compte.</p>
            </li>
            <li className="step">
              <span className="step__n">2</span>
              <h3 className="h3">Choisissez et payez</h3>
              <p>Trouvez un événement, choisissez votre billet et payez par Mobile Money.</p>
            </li>
            <li className="step">
              <span className="step__n">3</span>
              <h3 className="h3">Montrez votre QR code</h3>
              <p>À l'entrée, l'organisateur scanne votre billet. Vous êtes à l'intérieur.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Organisateurs */}
      <section className="org-band">
        <div className="container split">
          <div className="split__text">
            <h2 className="h2 h2--light">Vous organisez ? Vendez vos billets et contrôlez vos entrées</h2>
            <p className="lead lead--light">
              Publiez votre événement gratuitement, suivez vos ventes en temps réel et scannez
              les billets à l'entrée avec votre propre téléphone.
            </p>
            <ul className="feature-list feature-list--light">
              <li><IconChart /><div><strong>Ventes en temps réel</strong><span>Billets vendus, recettes et places restantes.</span></div></li>
              <li><IconScan /><div><strong>Scanner intégré</strong><span>Aucun matériel à acheter : un téléphone suffit.</span></div></li>
            </ul>
            <Link href="/organisateurs" className="btn btn--light">Découvrir l'espace organisateur</Link>
          </div>
          <div className="split__visual org-band__visual">
            <div className="org-band__photo">
              <Photo name="nightDrummer" alt="Batteur sur scène lors d'un concert de nuit" sizes="(max-width: 900px) 90vw, 520px" />
            </div>
            <PhoneFrame className="phone--float"><ScreenScanner /></PhoneFrame>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container container--narrow">
          <div className="section-head section-head--center">
            <h2 className="h2">Questions fréquentes</h2>
          </div>
          <Faq limit={5} />
          <p className="faq-more">
            <Link href="/aide" className="btn btn--ghost">Toutes les questions</Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
