import { WORKFLOW_PREVIEW } from "@/content/experience";
import styles from "./WorkflowPreview.module.css";

type WorkflowId = (typeof WORKFLOW_PREVIEW.examples)[number]["id"];

// A shared exhibition mark appears on paper, across screens and in time.
// All three studies are decorative. The adjacent brief describes each one.
function Study({ kind }: { kind: WorkflowId }) {
  const planet = <span className={styles.planet} />;
  const name = <span className={styles.name}>{WORKFLOW_PREVIEW.subject}</span>;

  return (
    <span className={styles.study} aria-hidden="true">
      {kind === "brand" && (
        <>
          <span className={styles.poster}>{name}{planet}</span>
          <span className={styles.invitation}>{planet}{name}</span>
        </>
      )}
      {kind === "interface" && (
        <>
          <span className={styles.desktop}>{name}{planet}</span>
          <span className={styles.phone}>{name}{planet}</span>
        </>
      )}
      {kind === "motion" && (
        <span className={styles.storyboard}>
          <span>{planet}</span>
          <span>{planet}</span>
          <span>{planet}{name}</span>
        </span>
      )}
    </span>
  );
}

// Native disclosures work without JS, network calls, or Studio access.
export default function WorkflowPreview() {
  return (
    <section id="workflow-preview" className={styles.section} aria-labelledby="workflow-heading">
      <div className={styles.inner}>
        <h2 id="workflow-heading" className={styles.heading}>{WORKFLOW_PREVIEW.heading}</h2>
        <p className={styles.intro}>
          {WORKFLOW_PREVIEW.description} <a href="#canvas">{WORKFLOW_PREVIEW.canvasLink}</a>.
        </p>
        <p className={styles.disclosure}>{WORKFLOW_PREVIEW.disclosure}</p>
        {WORKFLOW_PREVIEW.examples.map((example, index) => (
          <details key={example.id} className={styles.example} open={index === 0}>
            <summary className={styles.summary}>
              <Study kind={example.id} />
              <span>
                {example.title}
                <span className={styles.brief}>{example.brief}</span>
              </span>
            </summary>
            <ol className={styles.stages} role="list">
              {example.stages.map((stage, step) => (
                <li key={stage.title} className={styles.stage}>
                  <h3><span aria-hidden="true" className={styles.number}>0{step + 1}</span>{stage.title}</h3>
                  <p>{stage.detail}</p>
                </li>
              ))}
            </ol>
          </details>
        ))}
      </div>
    </section>
  );
}
