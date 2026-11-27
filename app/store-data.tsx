export const products = [
  { slug: "structure-tee", number: "01", name: "Structure Tee", category: "The architectural essential", image: "/ORA/images/structure-tee.svg", intro: "A familiar form, given a new architecture.", tone: "Washed black", details: ["Relaxed, box-fit silhouette", "Sculpted 3D sleeve with an extended curved panel", "Diagonal architectural seam across the front", "Custom engraved metal Ø hardware", "Proposed 280 GSM heavyweight cotton jersey"] },
  { slug: "wrap-tee", number: "02", name: "Wrap Tee", category: "An exercise in movement", image: "/ORA/images/wrap-tee.svg", intro: "An asymmetric layer that moves with the body.", tone: "Stone", details: ["Relaxed boxy silhouette", "Asymmetric overlapping front", "Natural drape through the wrap construction", "Adjustable side fastening", "Custom Ø cord hardware"] },
  { slug: "panel-tee", number: "03", name: "Panel Tee", category: "Everyday form, reconfigured", image: "/ORA/images/panel-tee.svg", intro: "A study in contrast, line and proportion.", tone: "Charcoal / stone", details: ["Heavyweight cotton jersey", "Contrasting fabric panels", "Curved, organic seam construction", "Sculpted sleeve panels", "Distinct front and back construction"] }
] as const;

export function SiteHeader() {
  return <><div className="announcement">ØRA — COLLECTION 001 · DIFFERENT BY DESIGN</div><header className="header"><nav className="nav"><a href="/ORA/shop/">Shop</a><a href="/ORA/collection-001/">Collection 001</a><a href="/ORA/about/">About</a></nav><a className="wordmark" href="/ORA/" aria-label="ØRA home">ØRA</a><a className="header-link" href="/ORA/bag/">Bag <span aria-hidden="true">↗</span></a></header></>;
}
export function SiteFooter() {
  return <footer className="footer"><a className="footer-logo" href="/ORA/">ØRA</a><span>MORE THAN A TEE. A STRUCTURE.</span><span>© ØRA 2026</span></footer>;
}
export function ProductCard({ product }: { product: typeof products[number] }) {
  return <article className="product-card"><a href={`/ORA/products/${product.slug}/`} className="product-card-link"><div className="product-image"><img src={product.image} alt={product.name + " original ØRA garment design illustration"} /><span className="product-index">ØRA / {product.number}</span><span className="image-caption">GARMENT STUDY — FRONT VIEW</span></div><div className="product-heading"><div><div className="product-name">{product.name}</div><div className="product-category">{product.category}</div></div><span className="product-number">{product.number} / 03</span></div><p className="product-intro">{product.intro}</p><span className="text-link">View product ↗</span></a></article>;
}
