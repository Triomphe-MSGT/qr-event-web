import localFont from "next/font/local";
import "./globals.css";
import PromoBar from "@/components/PromoBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Splash from "@/components/Splash";
import RouteProgress from "@/components/RouteProgress";
import Reveal from "@/components/Reveal";
import HideOnApp from "@/components/HideOnApp";

const display = localFont({
  src: [
    { path: "../public/fonts/BricolageGrotesque-500.ttf", weight: "500" },
    { path: "../public/fonts/BricolageGrotesque-700.ttf", weight: "700" },
    { path: "../public/fonts/BricolageGrotesque-800.ttf", weight: "800" },
  ],
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "../public/fonts/Inter-400.ttf", weight: "400" },
    { path: "../public/fonts/Inter-500.ttf", weight: "500" },
    { path: "../public/fonts/Inter-600.ttf", weight: "600" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: {
    default: "QR-Event | Les événements du Cameroun dans votre poche",
    template: "%s | QR-Event",
  },
  description:
    "Trouvez les concerts, festivals, hackathons et sorties du Cameroun, payez par Orange Money ou MTN Mobile Money et entrez avec votre billet QR code.",
  openGraph: {
    title: "QR-Event",
    description: "Les événements du Cameroun dans votre poche.",
    locale: "fr_CM",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#FF4D3D",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>
        <Splash />
        <RouteProgress />
        <Reveal />
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <HideOnApp><PromoBar /></HideOnApp>
        <HideOnApp><Header overHero /></HideOnApp>
        <main id="contenu">{children}</main>
        <HideOnApp><Footer /></HideOnApp>
      </body>
    </html>
  );
}
