import Link from "next/link";
import { CANVAS } from "@/content/experience";
import { GUIDES } from "@/content/guides";
import styles from "./SiteHeader.module.css";

type HeaderProps = { current?: "/" | (typeof GUIDES)[number]["href"] };

export default function SiteHeader({ current }: HeaderProps) {
  return (
    <header className={`canvas-nav site-header ${styles.header}`}>
      <Link href="/" className="canvas-brand">
        {CANVAS.brand}
      </Link>
      <nav aria-label="Primary" className={styles.links}>
        {GUIDES.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="canvas-navlink"
            aria-current={current === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
        {current === "/" ? (
          <a href="#waitlist" className="canvas-navlink">{CANVAS.navCta}</a>
        ) : (
          <Link href="/#waitlist" className="canvas-navlink">{CANVAS.navCta}</Link>
        )}
      </nav>
    </header>
  );
}
