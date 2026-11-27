"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ProductCard, SiteFooter, SiteHeader, products } from "./store-data";

export default function Home() {
  return <><SiteHeader/><main>
    <section className="hero"><div className="hero-art"><img src={products[0].image} alt="Editorial fashion portrait in a dark oversized tee"/></div><div className="hero-shade"/><div className="hero-copy"><div className="eyebrow">A different point of view / 001</div><h1>MORE THAN A TEE.<br/><em>A STRUCTURE.</em></h1><p>Everyday forms, reconsidered through shape, proportion and construction.</p><a className="button" href="/ORA/collection-001/">Explore Collection 001 <ArrowDownRight size={14}/></a></div><div className="hero-index">01 — 03<br/>THE FIRST STUDY</div></section>
    <section className="collection section"><div className="section-head"><div><div className="eyebrow">The first study / 2026</div><h2>Collection <em>001</em></h2></div><p>Three interpretations of the everyday tee.<br/>One considered design language.</p></div><div className="product-grid">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div><div className="shop-all"><a className="text-link" href="/ORA/shop/">Shop all pieces <ArrowUpRight size={13}/></a></div><p className="collection-note">Editorial imagery is used for visual direction. Final ØRA product samples, colour approvals and release details will be confirmed before sale.</p></section>
    <section className="manifesto"><div className="manifesto-art"><img src={products[2].image} alt="Editorial photograph of a black tee"/></div><div className="manifesto-copy"><div className="eyebrow">The ØRA philosophy</div><h2>Designed<br/><em>differently.</em></h2><p>We look at the familiar from a different angle. Shape, proportion and construction become the language. Quiet details do the talking. No excess. No shortcuts. Just considered pieces with a point of view.</p><a className="text-link" href="/ORA/about/">Discover ØRA <ArrowUpRight size={13}/></a></div></section>
    <section className="closing"><div className="eyebrow">ØRA / Est. in intention</div><h2>Different<br/><em>by design.</em></h2><p>Collection 001. The beginning of a new uniform.</p><a className="button light" href="/ORA/shop/">Explore the collection <ArrowUpRight size={14}/></a></section>
  </main><SiteFooter/></>;
}
