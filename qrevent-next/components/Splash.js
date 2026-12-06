// Écran d'ouverture affiché au premier chargement du site (animation 100 % CSS).
export default function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width="96" height="96" className="splash__mark" />
      <p className="splash__word">QR-Event</p>
      <span className="splash__bar"><span /></span>
    </div>
  );
}
