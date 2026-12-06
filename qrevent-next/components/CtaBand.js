import Photo from "./Photo";
import DownloadButton from "./DownloadButton";

export default function CtaBand({
  title = "Votre prochaine sortie commence ici",
  text = "Installez QR-Event, trouvez un événement près de chez vous et gardez votre billet dans votre poche.",
  photo = "edm",
}) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <Photo name={photo} alt="" sizes="100vw" />
      <div className="cta-band__shade" aria-hidden="true" />
      <div className="container cta-band__inner">
        <h2 id="cta-title" className="h2 h2--light">{title}</h2>
        <p>{text}</p>
        <DownloadButton variant="light" />
      </div>
    </section>
  );
}
