"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icon";
import { useCart } from "@/context/cart-context";
import { useSearch } from "@/context/search-context";

const LINKS = [
  { href: "/catalog/chairs", label: "Chairs" },
  { href: "/catalog/mice", label: "Mice" },
  { href: "/catalog/keyboards", label: "Keyboards" },
  { href: "/catalog/headsets", label: "Headsets" },
  { href: "/catalog/desks", label: "Desks" },
  { href: "/catalog/accessories", label: "Accessories" },
  { href: "/catalog", label: "All products" },
];

export function Nav() {
  const pathname = usePathname();
  const { cartCount, openCart } = useCart();
  const { openSearch } = useSearch();

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          <img src="/assets/logo-house.svg" alt="" width={34} height={34} />
          <span>House of Gaming</span>
        </Link>
        <nav className="nav-links" aria-label="Categories">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="nav-btn" onClick={openSearch} aria-label="Search products">
            <Icon name="search" size={20} />
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={openCart}
            aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <Icon name="cart" size={20} />
            {cartCount > 0 && <span className="nav-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
