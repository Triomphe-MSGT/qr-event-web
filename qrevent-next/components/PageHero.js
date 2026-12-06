import Photo from "./Photo";

// Ouverture des pages intérieures : photo plein cadre, titre en blanc.
export default function PageHero({ photo, alt, title, text, children, position }) {
  return (
    <section className="page-hero">
      <Photo name={photo} alt={alt} priority position={position} />
      <div className="page-hero__shade" aria-hidden="true" />
      <div className="container page-hero__inner">
        <h1 className="h1 h1--page">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
        {children}
      </div>
    </section>
  );
}
