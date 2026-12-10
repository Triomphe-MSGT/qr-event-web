"use client";

import { useEffect, useState } from "react";

// Affiche l'application web QR-Event en plein écran sur sa propre page (/app), sans l'en-tête du site.
export default function WebApp({ src }) {
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="webapp">
      <iframe
        className={`webapp__frame ${loaded ? "is-loaded" : ""}`}
        src={src}
        title="Application web QR-Event"
        allow="camera; geolocation; clipboard-read; clipboard-write; payment; fullscreen; web-share"
        onLoad={() => setLoaded(true)}
      />
      {!loaded && (
        <div className="webapp__loading" role="status" aria-live="polite">
          <div className="loader-qr" aria-hidden="true"><span /><span /><span /><span /></div>
          <p>Ouverture de l'application…</p>
          {slow && (
            <p className="webapp__slow">
              Le premier démarrage peut prendre jusqu'à une minute. Merci de patienter.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
