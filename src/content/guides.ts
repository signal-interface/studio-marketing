export const GUIDES = [
  { href: "/technical", label: "Technical" },
  { href: "/resources", label: "Resources" },
] as const;

export const PLANNED_STAGES = [
  {
    name: "Intent",
    detail: "Capture the audience, the desired response and the details that must survive every revision.",
  },
  {
    name: "Planning",
    detail: "Break the brief into deliverables. Decide what they share, what each format needs and where the creator should weigh in.",
  },
  {
    name: "Governed execution",
    detail: "Work within the agreed direction and permitted materials. If a step calls for a new reference or a wider scope, pause for a decision.",
  },
  {
    name: "Review",
    detail: "Compare each draft with the brief. Keep what works and send a specific change back to the relevant step.",
  },
  {
    name: "Delivery",
    detail: "Gather the versions the creator approved, along with their intended formats and notes for the people using them.",
  },
] as const;
