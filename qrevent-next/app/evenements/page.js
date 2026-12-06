import Link from "next/link";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import DownloadButton from "@/components/DownloadButton";
import CtaBand from "@/components/CtaBand";
import { PhoneFrame, ScreenEvents } from "@/components/Phones";
import { CATEGORIES, CITIES, SITE } from "@/lib/site";

export const metadata = {
  title: "Événements au Cameroun",
  description: "Concerts, festivals, hackathons, gastronomie et sport : les événements de toutes les villes du Cameroun sur QR-Event.",
};

export default function EvenementsPage() {
  return (
    <>
      <PageHero
        photo="outdoorShow"
        alt="Artiste au micro entouré d'un public en plein air"
        title="Ce qui se passe près de chez vous"
        text="Des grandes scènes de Douala aux ateliers tech de Yaoundé, chaque événement publié sur QR-Event est réservable depuis l'application."
        position="center 30%"
      >
        <div className="hero__actions">
          <DownloadButton />
          <Link href={SITE.webAppPath} className="btn btn--glass">Parcourir sur le web</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Parcourir par catégorie</h2>
            <p className="lead">Choisissez une ambiance, l'application vous montre les dates à venir.</p>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <Link key={c.slug} href="/telecharger" className={`cat-card cat-card--grid ${i === 0 ? "cat-card--wide" : ""}`}>
                <Photo name={c.photo} alt="" sizes="(max-width: 700px) 100vw, 33vw" />
                <span className="cat-card__shade" aria-hidden="true" />
                <span className="cat-card__body">
                  <strong>{c.title}</strong>
                  <span>{c.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container split">
          <div className="split__text">
            <h2 className="h2">Toutes les villes du Cameroun</h2>
            <p className="lead">
              Filtrez par ville dans l'application pour ne voir que ce qui se passe autour de vous.
            </p>
            <ul className="city-list">
              {CITIES.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div className="split__visual split__visual--glow">
            <PhoneFrame tilt="right"><ScreenEvents /></PhoneFrame>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container quote-band">
          <div className="quote-band__photo">
            <Photo name="drummerWoman" alt="Percussionniste en tenue traditionnelle pendant un festival" sizes="(max-width: 900px) 100vw, 45vw" position="center 25%" />
          </div>
          <div className="quote-band__text">
            <h2 className="h2">Vous ne trouvez pas votre événement ?</h2>
            <p className="lead">
              Demandez à l'organisateur de le publier sur QR-Event. La publication est gratuite
              et prend quelques minutes.
            </p>
            <Link href="/organisateurs" className="btn btn--ghost">Partager la page organisateurs</Link>
          </div>
        </div>
      </section>

      <CtaBand photo="festivalFireworks" title="Ne ratez plus une date" />
    </>
  );
}
