import Link from "next/link";
import { Icon } from "@/components/icon";
import { ProductArt } from "@/components/product-art";
import { ProductCard } from "@/components/product-card";
import type { ArtLook } from "@/lib/art-look";
import { discountOf } from "@/lib/format";
import type { BannerSlide, Category, Product, ProductArt as ArtKind } from "@/lib/types";

const ROOMS: { id: string; art: ArtKind; label: string; look: Partial<ArtLook>; line: string }[] = [
  { id: "chairs", art: "chair", label: "Chairs", look: { variant: "racing" }, line: "Seats that still feel good in hour five." },
  { id: "mice", art: "mouse", label: "Mice", look: { body: "#F4F6FA" }, line: "Light, quick, and shaped for your grip." },
  { id: "keyboards", art: "keyboard", label: "Keyboards", look: { variant: "75", body: "#2B4480" }, line: "From compact 60% boards to full size." },
  { id: "headsets", art: "headset", label: "Headsets", look: { variant: "band", accent: "#F7C948" }, line: "Hear every footstep, wired or wireless." },
];

const FACTS = [
  { icon: "truck", title: "Free EU shipping over 150 €", text: "Smaller orders ship for 12 €." },
  { icon: "return", title: "30-day returns", text: "Try it at your own desk first." },
  { icon: "shield", title: "Manufacturer warranty", text: "Authentic products only." },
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
  const from = (id: string) => {
    const prices = inCat(id).map((p) => p.price);
    return prices.length ? `from ${Math.min(...prices)} €` : "";
  };
  const offers = products
    .filter((p) => discountOf(p) > 0 && p.stock !== "err")
    .sort((a, b) => discountOf(b) - discountOf(a))
    .slice(0, 4);
  const extras = categories.filter((c) => !ROOMS.some((r) => r.id === c.id) && c.count > 0);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Every room is a game room.</h1>
            <p>Chairs, mice, keyboards and headsets from the brands players trust, delivered across Europe.</p>
            <Link href="/catalog" className="btn btn--brand btn--lg">Shop all products</Link>
          </div>

          <div className="house">
            <svg className="house-roof" viewBox="0 0 600 150" aria-hidden="true">
              <path d="M446 20h44v70h-44z" fill="#C94F1C" />
              <path d="M440 12h56v14h-56z" fill="#FF9A6A" />
              <path d="M300 4 600 138v12H0v-12z" fill="#FF7A3D" />
              <path d="M300 4 600 138v12H300z" fill="#EE6527" />
              <rect x="240" y="66" width="120" height="58" rx="29" fill="#141B33" />
              <path d="M264 78h12v11h11v12h-11v11h-12v-11h-11V89h11z" fill="#FFE08A" />
              <circle cx="318" cy="103" r="8" fill="#F79179" />
              <circle cx="336" cy="87" r="8" fill="#8AB8F7" />
            </svg>
            <div className="house-rooms">
              {ROOMS.map((r) => (
                <Link key={r.id} href={`/catalog/${r.id}`} className="house-room" data-room={r.id}>
                  <span className="house-lamp" />
                  <ProductArt kind={r.art} look={r.look} />
                  <span className="house-label">
                    <strong>{r.label}</strong>
                    <span>{from(r.id)}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {ROOMS.map((r) => {
        const items = inCat(r.id);
        if (items.length === 0) return null;
        return (
          <section key={r.id} className="container shelf" data-room={r.id}>
            <Link href={`/catalog/${r.id}`} className="shelf-door">
              <h2>{categories.find((c) => c.id === r.id)?.name ?? r.label}</h2>
              <p>{r.line}</p>
              <span className="shelf-more">
                See all {items.length} <Icon name="arrow" size={18} />
              </span>
            </Link>
            <div className="shelf-items">
              {pick(items, 3).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        );
      })}

      {/* Managed in /admin/banners */}
      {bannerSlides.length > 0 && (
        <section className="container promos" aria-label="Promotions">
          {bannerSlides.map((s) => {
            const room = ROOMS.find((r) => s.href.endsWith(`/${r.id}`));
            return (
              <Link key={s.id} href={s.href} className="promo" style={{ background: s.bg }}>
                <div>
                  {s.tag && <p className="promo-tag">{s.tag}</p>}
                  {/* Seeded slides store the line break as a literal \n */}
                  <h2>{s.title.replace(/\\n/g, "\n")}</h2>
                  {s.sub && <p>{s.sub}</p>}
                  <span className="promo-cta">{s.cta} <Icon name="arrow" size={18} /></span>
                </div>
                {s.imageUrl ? (
                  <img src={s.imageUrl} alt="" />
                ) : (
                  <ProductArt kind={room?.art ?? "controller"} look={{ body: "#F4F6FA", accent: s.accent }} />
                )}
              </Link>
            );
          })}
        </section>
      )}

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

      {extras.length > 0 && (
        <section className="container section">
          <div className="section-head"><h2>Finish the setup</h2></div>
          <div className="extras">
            {extras.map((c) => (
              <Link key={c.id} href={`/catalog/${c.id}`} className="extra" data-room={c.id}>
                <span><strong>{c.name}</strong>{c.count} products {from(c.id)}</span>
                <ProductArt kind={c.art} />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="container facts" aria-label="Delivery and returns">
        {FACTS.map((f) => (
          <div key={f.title}>
            <Icon name={f.icon} size={26} />
            <div><h3>{f.title}</h3><p>{f.text}</p></div>
          </div>
        ))}
      </section>
    </>
  );
}
