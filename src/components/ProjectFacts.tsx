import type { Project } from "@/lib/projects";
import "./project-facts.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-08" -> "Aug 2026". Returns the input unchanged if it isn't YYYY-MM. */
export function formatMonth(value: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : value;
}

/**
 * The structured part of a project card: a short label/value list built from
 * the card's data fields, so the card doesn't need prose to say what's there.
 * Renders nothing for a card that hasn't moved to the new format yet.
 */
export default function ProjectFacts({ project }: { project: Project }) {
  const rows: Array<[label: string, value: string]> = [];
  if (project.tech?.length) rows.push(["Built with", project.tech.join(", ")]);
  if (project.features?.ready.length) rows.push(["Ready", project.features.ready.join(", ")]);
  if (project.features?.planned?.length) rows.push(["Planned", project.features.planned.join(", ")]);
  if (project.started) rows.push(["Started", formatMonth(project.started)]);

  if (rows.length === 0) return null;

  return (
    <dl className="project-facts">
      {rows.map(([label, value]) => (
        <div className="project-facts__row" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
