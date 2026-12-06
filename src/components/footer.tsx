import Link from "next/link";
import { CATEGORIES } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/assets/logo-house.svg" alt="" width={48} height={48} />
          <p>House of Gaming</p>
        </div>
        <div>
          <h2>Shop</h2>
          <ul className="footer-cats">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/catalog/${c.id}`}>{c.name}</Link>
              </li>
            ))}
            <li><Link href="/catalog?offers=1">Offers</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href="mailto:support@houseofgaming.eu">support@houseofgaming.eu</a></li>
            <li>+383 44 000 000</li>
            <li>Monday to Saturday, 09:00 to 18:00</li>
          </ul>
        </div>
      </div>
      <p className="container footer-legal">© {new Date().getFullYear()} House of Gaming</p>
    </footer>
  );
}
