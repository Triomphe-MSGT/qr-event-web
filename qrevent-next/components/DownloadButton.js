import { SITE } from "@/lib/site";
import { IconAndroid } from "./Icons";

// Bouton principal : télécharge directement l'APK Android.
// variant: "primary" (dégradé) | "light" (blanc) | "ghost" (contour)
export default function DownloadButton({ variant = "primary", label = "Télécharger l'application", className = "", icon = true }) {
  const cls = `btn btn--${variant} ${className}`.trim();
  return (
    <a className={cls} href={SITE.apkUrl} download="QR-Event.apk">
      {icon && <IconAndroid width={20} height={20} />}
      {label}
    </a>
  );
}
