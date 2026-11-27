"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const products = [
  {
    number: "01",
    name: "Structure Tee",
    category: "The architectural essential",
    image: "/ORA/images/structure-tee.svg",
    intro: "A familiar form, given a new architecture.",
    details: [
      "Relaxed, box-fit silhouette",
      "Sculpted 3D sleeve with an extended curved panel",
      "Diagonal architectural seam across the front",
      "Custom engraved metal Ø hardware",
      "Proposed 280 GSM heavyweight cotton jersey",
    ],
    tone: "Washed black",
  },
  {
    number: "02",
    name: "Wrap Tee",
    category: "An exercise in movement",
    image: "/ORA/images/wrap-tee.svg",
    intro: "An asymmetric layer that moves with the body.",
    details: [
      "Relaxed boxy silhouette",
      "Asymmetric overlapping front",
      "Natural drape through the wrap construction",
      "Adjustable side fastening",
      "Custom Ø cord hardware",
    ],
    tone: "Stone",
  },
  {
    number: "03",
    name: "Panel Tee",
    category: "Everyday form, reconfigured",
    image: "/ORA/images/panel-tee.svg",
    intro: "A study in contrast, line and proportion.",
    details: [
      "Heavyweight cotton jersey",
      "Contrasting fabric panels",
      "Curved, organic seam construction",
      "Sculpted sleeve panels",
      "Distinct front and back construction",
    ],
    tone: "Charcoal / stone",
  },
];

export default function Home() {
  return (
    <>
      <div className="announcement">ØRA — COLLECTION 001 · DIFFERENT BY DESIGN</div>
      <header className="header">
        <nav className="nav"><a href="#collection">Collection</a><a href="#about">The approach</a></nav>
        <a className="wordmark" href="#" aria-label="ØRA home">ØRA</a>
        <a className="header-link" href="#contact">Studio <ArrowUpRight size={13} /></a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-art"><img src="/ORA/images/structure-tee.svg" alt="ØRA Structure Tee design study" /></div>
          <div className="hero-shade" />
          <div className="hero-copy">
            <div className="eyebrow">A different point of view / 001</div>
            <h1>MORE THAN A TEE.<br /><em>A STRUCTURE.</em></h1>
            <p>Everyday forms, reconsidered through shape, proportion and construction.</p>
            <a className="button" href="#collection">Explore Collection 001 <ArrowDownRight size={14} /></a>
          </div>
          <div className="hero-index">01 — 03<br />THE FIRST STUDY</div>
        </section>

        <section className="collection section" id="collection">
          <div className="section-head">
            <div><div className="eyebrow">The first study / 2026</div><h2>Collection <em>001</em></h2></div>
            <p>Three interpretations of the everyday tee.<br />One considered design language.</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.number}>
                <div className="product-image">
                  <img src={product.image} alt={product.name + " original ØRA garment design illustration"} />
                  <span className="product-index">ØRA / {product.number}</span>
                  <span className="image-caption">GARMENT STUDY — FRONT VIEW</span>
                </div>
                <div className="product-heading">
                  <div><div className="product-name">{product.name}</div><div className="product-category">{product.category}</div></div>
                  <span className="product-number">{product.number} / 03</span>
                </div>
                <p className="product-intro">{product.intro}</p>
                <div className="detail-label">DESIGN DETAILS</div>
                <ul className="detail-list">{product.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                <div className="product-tone"><span>COLOUR STUDY</span><span>{product.tone}</span></div>
              </article>
            ))}
          </div>
          <p className="collection-note">Design direction and garment specifications shown. Final samples, colour approvals and release details will be confirmed before sale.</p>
        </section>

        <section className="manifesto" id="about">
          <div className="manifesto-art"><img src="/ORA/images/panel-tee.svg" alt="ØRA Panel Tee construction study" /></div>
          <div className="manifesto-copy">
            <div className="eyebrow">The ØRA philosophy</div>
            <h2>Designed<br /><em>differently.</em></h2>
            <p>We look at the familiar from a different angle. Shape, proportion and construction become the language. Quiet details do the talking. No excess. No shortcuts. Just considered pieces with a point of view.</p>
            <a className="text-link" href="#construction">The way we construct <ArrowUpRight size={13} /></a>
          </div>
        </section>

        <section className="construction section" id="construction">
          <div className="construction-head"><div className="eyebrow">Form follows feeling / 001</div><h2>Built into <em>the form.</em></h2><p>Details are developed in the pattern — not printed on afterwards.</p></div>
          <div className="principles">
            <div><span>01 / SILHOUETTE</span><strong>Box fit, reworked</strong><p>Familiar proportions with sculpted sleeves and considered volume.</p></div>
            <div><span>02 / CONSTRUCTION</span><strong>Seams with intention</strong><p>Diagonal lines, curved panels and asymmetric layering.</p></div>
            <div><span>03 / FINISH</span><strong>Custom Ø hardware</strong><p>Distinctive metal and cord details integrated into the garment.</p></div>
          </div>
        </section>

        <section className="closing" id="contact">
          <div className="eyebrow">ØRA / Est. in intention</div>
          <h2>Different<br /><em>by design.</em></h2>
          <p>Collection 001. The beginning of a new uniform.</p>
          <a className="button light" href="#collection">Explore the collection <ArrowUpRight size={14} /></a>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-logo" href="#">ØRA</a>
        <span>MORE THAN A TEE. A STRUCTURE.</span>
        <span>© ØRA 2026</span>
      </footer>
    </>
  );
}
