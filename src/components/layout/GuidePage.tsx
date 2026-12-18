import type { ReactNode } from "react";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/SiteHeader";
import { ACCESS } from "@/content/experience";
import type { GUIDES } from "@/content/guides";
import styles from "./GuidePage.module.css";

type GuideProps = {
  guide: (typeof GUIDES)[number];
  heading: string;
  intro: string;
  children: ReactNode;
};

export default function GuidePage({ guide, heading, intro, children }: GuideProps) {
  return (
    <>
      <div className={styles.page}>
        <SiteHeader current={guide.href} />
        <main className={styles.main}>
          <header className={styles.intro}>
            <p className={styles.label}>{guide.label}</p>
            <h1>{heading}</h1>
            <p>{intro}</p>
          </header>
          {children}
          <div className={styles.actions}>
            <Link href="/#waitlist" className="canvas-cta">{ACCESS.submit}</Link>
            <Link href="/#workflow-preview" className={styles.link}>
              Explore the workflow examples
            </Link>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
