import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/layout/GuidePage";
import styles from "@/components/layout/GuidePage.module.css";
import { GUIDES } from "@/content/guides";
import { SITE } from "@/lib/constants";

const [, resources] = GUIDES;
const description =
  "Write a creative brief, prepare your references and review a sample campaign with this practical guide from Faraday Studio.";

export const metadata: Metadata = {
  title: resources.label,
  description,
  alternates: { canonical: resources.href },
  openGraph: {
    title: `${resources.label} — ${SITE.name}`,
    description,
    url: resources.href,
    siteName: SITE.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: resources.label, description },
};

export default function ResourcesPage() {
  return (
    <GuidePage
      guide={resources}
      heading="Write a brief your team can use."
      intro="Give everyone a way to judge the first draft. Start with one sentence, mark what matters in your references and agree on a review before work begins."
    >
      <nav className={styles.contents} aria-label="On this page">
        <a href="#brief">Creative brief</a>
        <a href="#references">Reference checklist</a>
        <a href="#example">Worked example</a>
      </nav>
      <section id="brief" className={styles.section}>
        <h2>Write the brief</h2>
        <div className={styles.copy}>
          <p>Copy this sentence into your project notes and fill in the gaps.</p>
          <p className={styles.template}>
            Create [deliverable] for [audience] so they [take an action]. It should
            feel [tone], include [essentials] and work in [format] by [date].
          </p>
          <p>
            Name the person who will approve it. Give them one question they can
            answer by looking at the work, such as “Can a first-time visitor spot the
            date and location in three seconds?”
          </p>
        </div>
      </section>
      <section id="references" className={styles.section}>
        <h2>Prepare your references</h2>
        <div className={styles.copy}>
          <ul className={styles.checklist}>
            <li>
              <strong>Choose a few examples.</strong> Give each one a job, such as
              showing the light, the type size or the pace of an edit.
            </li>
            <li>
              <strong>Mark the boundaries.</strong> Write down what to borrow and
              what to avoid. Try “Keep the wide margins. Leave out the texture.”
            </li>
            <li>
              <strong>Separate inspiration from usable files.</strong> Record the
              source and permission for each asset. Set aside anything whose usage
              rights are unclear.
            </li>
            <li>
              <strong>Identify the essentials.</strong> Put approved wording, logos
              and required dimensions together so a reviewer can find them.
            </li>
          </ul>
        </div>
      </section>
      <section id="example" className={styles.section}>
        <h2>A gallery invitation</h2>
        <div className={styles.copy}>
          <p className={styles.label}>Fictional project</p>
          <p>
            <strong>Brief.</strong> Invite local students to a free evening exhibition.
            Make a quiet, welcoming A3 poster and a square phone graphic. Both need the
            exhibition name, date, address and “Free entry.”
          </p>
          <p>
            <strong>Plan.</strong> Use one approved photograph and the same type family.
            Sketch both layouts before polishing either. Reserve space for the address
            outside the image crop.
          </p>
          <p>
            <strong>First draft.</strong> Try a full-height photograph on the poster
            and a tighter crop on the square. Keep the event details in the same order.
          </p>
          <p>
            <strong>Review.</strong> View the square on a phone. If the price is
            easy to miss, give specific feedback. “Move ‘Free entry’ beside the date
            and check both lines at phone size.”
          </p>
          <p>
            <strong>Handoff.</strong> After the organizer confirms the details,
            deliver the approved print PDF and square PNG with filenames that
            identify the format and version.
          </p>
          <p><Link href="/technical">See how Studio OS is being designed around a brief</Link></p>
        </div>
      </section>
    </GuidePage>
  );
}
