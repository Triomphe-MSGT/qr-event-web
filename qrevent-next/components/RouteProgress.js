"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Barre de progression en haut de l'écran pendant la navigation entre les pages.
export default function RouteProgress() {
  const pathname = usePathname();
  const [state, setState] = useState("idle"); // idle | loading | done
  const timer = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return;
      clearTimeout(timer.current);
      setState("loading");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    setState((s) => (s === "loading" ? "done" : s));
    timer.current = setTimeout(() => setState("idle"), 500);
    return () => clearTimeout(timer.current);
  }, [pathname]);

  return <div className={`route-progress route-progress--${state}`} aria-hidden="true" />;
}
