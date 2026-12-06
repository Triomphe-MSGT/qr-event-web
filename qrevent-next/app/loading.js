// Affiché par Next.js pendant le chargement d'une page.
export default function Loading() {
  return (
    <div className="page-loading" role="status" aria-live="polite">
      <div className="loader-qr" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <p>Chargement…</p>
    </div>
  );
}
