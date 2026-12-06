import Link from "next/link";
import Logo from "./Logo";
import { SITE, CITIES } from "@/lib/site";
import { IconAndroid, IconGlobe } from "./Icons";

const COLS = [
  {
    title: "QR-Event",
    links: [
      { href: "/evenements", label: "Événements" },
      { href: "/organisateurs", label: "Organisateurs" },
      { href: "/telecharger", label: "Télécharger" },
      { href: "/aide", label: "Aide et FAQ" },
    ],
  },
  {
    title: "Villes",
    links: CITIES.slice(0, 5).map((c) => ({ href: "/evenements", label: `Sortir à ${c}` })),
  },
  {
    title: "Contact",
    links: [
      { href: `mailto:${SITE.email}`, label: SITE.email, external: true },
      { href: `https://wa.me/${SITE.whatsapp}`, label: "WhatsApp", external: true },
      { href: "/aide#contact", label: "Centre d'aide" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p className="footer__pitch">
            Les sorties du Cameroun, de la billetterie à l'entrée, dans une seule application.
          </p>
          <div className="footer__stores">
            <a href={SITE.apkUrl} download="QR-Event.apk" className="store-badge">
              <IconAndroid width={22} height={22} />
              <span><small>Télécharger pour</small>Android</span>
            </a>
            <Link href={SITE.webAppPath} className="store-badge">
              <IconGlobe width={22} height={22} />
              <span><small>Ouvrir la</small>Version web</span>
            </Link>
          </div>
        </div>

        {COLS.map((col) => (
          <div key={col.title} className="footer__col">
            <h3 className="footer__title">{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.href}>{l.label}</a>
                  ) : (
                    <Link href={l.href}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer__legal">
        <p>© {year} QR-Event. Tous droits réservés.</p>
        <p className="footer__legal-links">
          <Link href="/aide">Conditions d'utilisation</Link>
          <Link href="/aide">Confidentialité</Link>
          <span>Photos : Pexels</span>
        </p>
      </div>
    </footer>
  );
}
