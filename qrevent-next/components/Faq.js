import { FAQ } from "@/lib/site";

// Accordéon natif (<details>) : accessible au clavier et fonctionnel sans JavaScript.
export default function Faq({ groups = FAQ, limit, showGroupTitles = false }) {
  const list = limit
    ? groups.flatMap((g) => g.items).slice(0, limit)
    : null;

  if (list) {
    return (
      <div className="faq">
        {list.map((it) => <FaqItem key={it.q} {...it} />)}
      </div>
    );
  }

  return (
    <div className="faq-groups">
      {groups.map((g) => (
        <div key={g.group} className="faq-group">
          {showGroupTitles && <h2 className="h3 faq-group__title">{g.group}</h2>}
          <div className="faq">
            {g.items.map((it) => <FaqItem key={it.q} {...it} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

function FaqItem({ q, a }) {
  return (
    <details className="faq__item">
      <summary className="faq__q">
        <span>{q}</span>
        <span className="faq__icon" aria-hidden="true" />
      </summary>
      <p className="faq__a">{a}</p>
    </details>
  );
}
