"use client";

import { useRef } from "react";
import Link from "next/link";
import Photo from "./Photo";
import { CATEGORIES } from "@/lib/site";
import { IconChevron } from "./Icons";

export default function CategoryCarousel({ title = "Une sortie pour chaque envie", intro, showAllLink = true }) {
  const track = useRef(null);

  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector(".cat-card");
    const step = card ? card.getBoundingClientRect().width + 20 : 300;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="section" aria-labelledby="cats-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <h2 id="cats-title" className="h2">{title}</h2>
            {intro && <p className="lead">{intro}</p>}
          </div>
          <div className="carousel-ctrl">
            {showAllLink && <Link href="/evenements" className="link-strong">Tout voir</Link>}
            <button type="button" className="round-btn" aria-label="Catégories précédentes" onClick={() => scroll(-1)}>
              <IconChevron dir="left" />
            </button>
            <button type="button" className="round-btn" aria-label="Catégories suivantes" onClick={() => scroll(1)}>
              <IconChevron />
            </button>
          </div>
        </div>
      </div>

      <div className="carousel" ref={track}>
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href="/evenements" className="cat-card">
            <Photo name={c.photo} alt="" sizes="(max-width: 700px) 75vw, 320px" />
            <span className="cat-card__shade" aria-hidden="true" />
            <span className="cat-card__body">
              <strong>{c.title}</strong>
              <span>{c.text}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
