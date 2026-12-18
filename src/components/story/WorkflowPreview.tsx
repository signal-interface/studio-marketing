import { WORKFLOW_PREVIEW } from "@/content/experience";
import styles from "./WorkflowPreview.module.css";

// This server-rendered story section illustrates planned workflows only.
// Native disclosures work without JS, network calls, or Studio access.
export default function WorkflowPreview() {
  return (
    <section id="workflow-preview" className={styles.section} aria-labelledby="workflow-heading">
      <div className={styles.inner}>
        <h2 id="workflow-heading" className={styles.heading}>{WORKFLOW_PREVIEW.heading}</h2>
        <p className={styles.intro}>{WORKFLOW_PREVIEW.description}</p>
        <p className={styles.disclosure}>{WORKFLOW_PREVIEW.disclosure}</p>
        <div className={styles.examples}>
          {WORKFLOW_PREVIEW.examples.map((example, index) => (
            <details key={example.id} className={styles.example} open={index === 0}>
              <summary className={styles.summary}>
                <span>{example.title}</span>
              </summary>
              <div className={styles.body}>
                <p className={styles.brief}>{example.brief}</p>
                <ol className={styles.stages}>
                  {example.stages.map((stage) => (
                    <li key={stage.title} className={styles.stage}>
                      <h3>{stage.title}</h3>
                      <p>{stage.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
