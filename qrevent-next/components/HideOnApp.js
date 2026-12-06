"use client";

import { usePathname } from "next/navigation";

// Masque son contenu (bandeau promo, pied de page) sur la page de l'application web.
export default function HideOnApp({ children }) {
  const pathname = usePathname();
  if (pathname === "/app" || pathname.startsWith("/app/")) return null;
  return children;
}
