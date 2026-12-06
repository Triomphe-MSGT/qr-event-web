import Photo from "./Photo";
import QrCode from "./QrCode";
import { IconSearch, IconCheck, IconMap, IconCalendar } from "./Icons";

// Maquettes d'écrans de l'application (illustrations, pas de vraies données).

export function PhoneFrame({ children, className = "", tilt }) {
  return (
    <div className={`phone ${tilt ? `phone--${tilt}` : ""} ${className}`}>
      <div className="phone__screen">
        <div className="phone__status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone__notch" />
          <span>4G</span>
        </div>
        {children}
      </div>
    </div>
  );
}

const LIST = [
  { title: "Nuit Makossa Live", where: "Douala, Akwa", when: "Sam. 20 déc.", price: "5 000 FCFA", photo: "guitarist" },
  { title: "Hackathon Yaoundé Tech", where: "Yaoundé, Bastos", when: "Ven. 9 janv.", price: "Gratuit", photo: "techMeeting" },
  { title: "Festival des Percussions", where: "Bafoussam", when: "Dim. 11 janv.", price: "2 000 FCFA", photo: "drummerWoman" },
];

export function ScreenEvents() {
  return (
    <div className="app">
      <p className="app__hello">Bonsoir</p>
      <p className="app__title">Que faire ce week-end ?</p>
      <div className="app__search"><IconSearch width={14} height={14} /> Concert, ville, hackathon…</div>
      <div className="app__chips" aria-hidden="true">
        <span className="is-on">Tout</span><span>Ce week-end</span><span>Gratuit</span>
      </div>
      <ul className="app__list">
        {LIST.map((e) => (
          <li key={e.title} className="app__card">
            <div className="app__thumb"><Photo name={e.photo} alt="" sizes="80px" /></div>
            <div className="app__meta">
              <strong>{e.title}</strong>
              <span>{e.where}</span>
              <span>{e.when}</span>
            </div>
            <em className="app__price">{e.price}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ScreenTicket() {
  return (
    <div className="app app--ticket">
      <p className="app__title">Mes billets</p>
      <div className="ticket">
        <div className="ticket__top">
          <div className="ticket__img"><Photo name="festivalFireworks" alt="" sizes="260px" /></div>
          <strong>Festival Nuits de Kribi</strong>
          <span><IconCalendar width={12} height={12} /> Sam. 27 déc., 20 h</span>
          <span><IconMap width={12} height={12} /> Plage de Kribi</span>
        </div>
        <div className="ticket__cut" aria-hidden="true" />
        <div className="ticket__bottom">
          <QrCode seed={42} className="ticket__qr" />
          <span className="ticket__type">Billet valable pour 1 personne</span>
          <span className="ticket__id">QRE-7K4-29X</span>
        </div>
      </div>
    </div>
  );
}

export function ScreenScanner() {
  return (
    <div className="app app--scan">
      <div className="scan__view">
        <div className="scan__frame"><QrCode seed={42} className="scan__qr" /></div>
      </div>
      <div className="scan__result">
        <span className="scan__ok"><IconCheck width={18} height={18} /></span>
        <div>
          <strong>Billet valide</strong>
          <span>Entrée enregistrée à 21:14</span>
        </div>
      </div>
      <div className="scan__count">
        <span>Entrées</span><strong>418 / 600</strong>
      </div>
    </div>
  );
}

export function Dashboard() {
  const bars = [32, 48, 41, 66, 58, 82, 74];
  return (
    <div className="dash" aria-label="Exemple de tableau de bord organisateur" role="img">
      <div className="dash__head">
        <strong>Nuit Makossa Live</strong>
        <span className="dash__live">En vente</span>
      </div>
      <div className="dash__kpis">
        <div><span>Billets vendus</span><strong>1 284</strong></div>
        <div><span>Recettes</span><strong>6,4 M FCFA</strong></div>
        <div><span>Entrées scannées</span><strong>0</strong></div>
      </div>
      <div className="dash__chart">
        {bars.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="dash__axis"><span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span></div>
    </div>
  );
}
