// Ré-monté à chaque navigation : déclenche l'animation d'entrée de la page.
export default function Template({ children }) {
  return <div className="page-enter">{children}</div>;
}
