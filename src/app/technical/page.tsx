import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/layout/GuidePage";
import styles from "@/components/layout/GuidePage.module.css";
import { GUIDES, PLANNED_STAGES } from "@/content/guides";
import { SITE } from "@/lib/constants";

const [technical] = GUIDES;
const description =
  "Explore the planned architecture of Faraday Studio OS, from creative intent through review and delivery, and see how the browser demo works today.";

export const metadata: Metadata = {
  title: technical.label,
  description,
  alternates: { canonical: technical.href },
  openGraph: {
    title: `${technical.label} — ${SITE.name}`,
    description,
    url: technical.href,
    siteName: SITE.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: technical.label, description },
};

export default function TechnicalPage() {
  return (
    <GuidePage
      guide={technical}
      heading="How the brief guides the work."
      intro="Faraday Studio OS is in development. We’re designing it to carry the same creative direction from the first sketch to the final handoff, even when the tools change."
    >
      <section className={styles.section}>
        <h2>What runs today</h2>
        <div className={styles.copy}>
          <p>
            The <Link href="/#canvas">homepage demo</Link> uses rules in your browser
            to interpret words and sketches and draw a preview. Try “Saturn” or sketch a
            circle with a ring. The demo makes no AI model calls.
          </p>
          <p>
            The workflow examples illustrate a proposed process. They don’t run Studio
            OS, approve work or deliver production files.
          </p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Why model choice comes later</h2>
        <div className={styles.copy}>
          <p>
            We’re designing Studio OS to be model-agnostic. The brief describes what
            matters to the creator. A separate plan describes how to do the work and
            which tools might fit each step.
          </p>
          <p>
            For example, a poster and a phone invitation may need different layouts.
            Changing the tool for one layout should leave the event name, date and
            visual direction intact.
          </p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>The planned workflow</h2>
        <div className={styles.copy}>
          <ol className={styles.stages}>
            {PLANNED_STAGES.map(({ name, detail }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <p>
            <Link href="/resources#example">Follow a sample brief through review</Link>
          </p>
        </div>
      </section>
    </GuidePage>
  );
}
