import Link from "next/link";
import { Icon } from "@/components/icon";
import { ProductCard } from "@/components/product-card";
import { discountOf } from "@/lib/format";
import { CATEGORY_PHOTO } from "@/lib/product-facts";
import type { BannerSlide, Category, Product } from "@/lib/types";

/** "split" puts the photo beside the products, "wide" runs it edge to edge above them. */
const CHAPTERS: { id: string; title: string; line: string; layout: "split" | "wide"; photo: string }[] = [
  { id: "chairs", title: "Chairs", line: "Support that holds up through the fifth hour.", layout: "split", photo: "/assets/photo/chairs-full.webp" },
  { id: "mice", title: "Mice", line: "Light shells and fast sensors, in shapes for every grip.", layout: "wide", photo: CATEGORY_PHOTO.mice },
  { id: "keyboards", title: "Keyboards", line: "Mechanical, optical and magnetic switches, from 60% to full size.", layout: "wide", photo: CATEGORY_PHOTO.keyboards },
  { id: "headsets", title: "Headsets", line: "Clear positional sound, wired or wireless.", layout: "wide", photo: CATEGORY_PHOTO.headsets },
];

const FACTS = [
  { title: "Free EU shipping over 150 €", text: "Smaller orders ship for 12 €." },
  { title: "30-day returns", text: "Try it at your own desk first." },
  { title: "Manufacturer warranty", text: "Authentic products only." },
];

/** A few products from different brands, best stocked first. */
function pick(products: Product[], n: number): Product[] {
  const sorted = [...products].sort((a, b) => b.quantity - a.quantity);
  const brands = new Set<string>();
  const first = sorted.filter((p) => !brands.has(p.brand) && brands.add(p.brand));
  return [...first, ...sorted.filter((p) => !first.includes(p))].slice(0, n);
}

export function HomeScreen({
  categories,
  products,
  bannerSlides,
}: {
  categories: Category[];
  products: Product[];
  bannerSlides: BannerSlide[];
}) {
  const inCat = (id: string) => products.filter((p) => p.cat === id);
  const from = (id: string) => Math.min(...inCat(id).map((p) => p.price));
  const offers = products
    .filter((p) => discountOf(p) > 0 && p.stock !== "err")
    .sort((a, b) => discountOf(b) - discountOf(a))
    .slice(0, 4);
  const extras = categories.filter((c) => !CHAPTERS.some((r) => r.id === c.id) && c.count > 0);

  return (
    <>
      <section className="hero">
        <img src="/assets/photo/hero.webp" alt="" fetchPriority="high" />
        <div className="container hero-inner">
          <h1>Equipment for serious play.</h1>
          <div className="hero-foot">
            <p>Chairs, mice, keyboards and headsets from Razer, Logitech G, Secretlab and Herman Miller.</p>
            <Link href="/catalog" className="btn btn--primary btn--lg">Shop all products</Link>
          </div>
        </div>
      </section>

      {CHAPTERS.map((c) => {
        const items = inCat(c.id);
        if (items.length === 0) return null;
        return (
          <section key={c.id} className={`chapter chapter--${c.layout}`}>
            <Link href={`/catalog/${c.id}`} className="chapter-photo">
              <img src={c.photo} alt="" loading="lazy" />
              <div className="chapter-copy">
                <h2>{c.title}</h2>
                <p>{c.line}</p>
                <span className="more">
                  {items.length} models from {from(c.id)} € <Icon name="arrow" size={20} />
                </span>
              </div>
            </Link>
            <div className="chapter-items">
              {pick(items, 4).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        );
      })}

      {offers.length > 0 && (
        <section className="container section" id="offers">
          <div className="section-head">
            <h2>Biggest price drops</h2>
            <Link href="/catalog?offers=1">See all offers</Link>
          </div>
          <div className="grid">
            {offers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Managed in /admin/banners */}
      {bannerSlides.length > 0 && (
        <section className="container section promos" aria-label="Promotions">
          {bannerSlides.map((s) => (
            <Link key={s.id} href={s.href} className="promo">
              {s.imageUrl && <img src={s.imageUrl} alt="" loading="lazy" />}
              {/* Seeded slides store the line break as a literal \n */}
              <h2>{s.title.replace(/\\n/g, "\n")}</h2>
              {s.sub && <p>{s.sub}</p>}
              <span className="more">{s.cta} <Icon name="arrow" size={20} /></span>
            </Link>
          ))}
        </section>
      )}

      {extras.length > 0 && (
        <section className="container section extras" aria-label="More categories">
          {extras.map((c) => (
            <Link key={c.id} href={`/catalog/${c.id}`} className="extra">
              {CATEGORY_PHOTO[c.id] && <img src={CATEGORY_PHOTO[c.id]} alt="" loading="lazy" />}
              <h2>{c.name}</h2>
              <span className="more">{c.count} models from {from(c.id)} € <Icon name="arrow" size={20} /></span>
            </Link>
          ))}
        </section>
      )}

      <section className="container section facts" aria-label="Delivery and returns">
        {FACTS.map((f) => (
          <div key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>
        ))}
      </section>
    </>
  );
}
