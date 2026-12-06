import { SITE } from "@/lib/site";

export default function PromoBar() {
  return (
    <div className="promo">
      <p className="container promo__inner">
        L'application Android QR-Event est disponible gratuitement.{" "}
        <a href={SITE.apkUrl} download="QR-Event.apk" className="promo__link">Installer maintenant</a>
      </p>
    </div>
  );
}
