/*
 * PREVIEW ONLY (PR #34): five ways to lay out a structured project card, all
 * drawn from the same WFH data, so Noah can pick one. Delete this file, its
 * CSS and the section in ProjectsPageClient before merging.
 */
import { Card, CardFooter, Container, Heading, Text, Link, Button, Pill } from "@noahwright/design";
import GitHubIcon from "./icons/GitHubIcon";
import ProjectFacts, { formatMonth } from "./ProjectFacts";
import { STAGE_LABELS, type Project, type ProjectStage } from "@/lib/projects";
import "./project-card-variants.css";

const TRACK: ProjectStage[] = ["prototype", "beta", "stable"];

function Footer({ project }: { project: Project }) {
  return (
    <CardFooter align="end">
      <Container direction="horizontal" itemSpacing="sm" padding="none" noGutters>
        <Link href={project.repoUrl} isExternal>
          <Button variant="ghost" icon={<GitHubIcon size={18} />}>
            GitHub
          </Button>
        </Link>
        {project.liveUrl ? (
          <Link href={project.liveUrl} isExternal>
            <Button variant="solid">Live Site</Button>
          </Link>
        ) : null}
      </Container>
    </CardFooter>
  );
}

function Pills({ items, stage }: { items: string[]; stage?: ProjectStage }) {
  return (
    <Container direction="horizontal" itemSpacing="xs" padding="none" noGutters>
      {stage ? (
        <Pill size="small" variant="secondary">
          {STAGE_LABELS[stage]}
        </Pill>
      ) : null}
      {items.map((item) => (
        <Pill key={item} size="small">
          {item}
        </Pill>
      ))}
    </Container>
  );
}

/** A: what the PR builds now. Stage pill + topic tags, summary, facts list. */
function FactsList({ project }: { project: Project }) {
  return (
    <Card titleAs="h3" title={project.name} subtitle={<Pills items={project.tags} stage={project.stage} />} footer={<Footer project={project} />}>
      <Text>{project.summary.text}</Text>
      <ProjectFacts project={project} />
    </Card>
  );
}

/** B: one quiet meta line, then the playable things as pills. Least text. */
function MetaLine({ project }: { project: Project }) {
  const meta = [
    project.stage ? STAGE_LABELS[project.stage] : null,
    project.started ? `since ${formatMonth(project.started)}` : null,
    project.tech?.join(", "),
  ].filter(Boolean);
  return (
    <Card titleAs="h3" title={project.name} subtitle={<Text tone="muted">{meta.join(" · ")}</Text>} footer={<Footer project={project} />}>
      <Text>{project.summary.text}</Text>
      {project.features ? (
        <div className="pcv-meta__features">
          <Text inline className="pcv-label">Play now</Text>
          <Pills items={project.features.ready} />
          {project.features.planned?.length ? (
            <Text tone="muted">Coming: {project.features.planned.join(", ")}</Text>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}

/** C: lifecycle as a track, tech as pills, features as a checklist. */
function Lifecycle({ project }: { project: Project }) {
  const current = project.stage ? TRACK.indexOf(project.stage) : -1;
  return (
    <Card titleAs="h3" title={project.name} subtitle={<Pills items={project.tech ?? []} />} footer={<Footer project={project} />}>
      <ol className="pcv-track" aria-label="Lifecycle">
        {TRACK.map((stage, i) => (
          <li
            key={stage}
            className={i < current ? "is-past" : i === current ? "is-current" : undefined}
            aria-current={i === current ? "step" : undefined}
          >
            {STAGE_LABELS[stage]}
          </li>
        ))}
      </ol>
      <Text>{project.summary.text}</Text>
      {project.features ? (
        <ul className="pcv-checklist">
          {project.features.ready.map((f) => (
            <li key={f} className="is-done">{f}</li>
          ))}
          {project.features.planned?.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      ) : null}
      {project.started ? <Text tone="muted">Started {formatMonth(project.started)}</Text> : null}
    </Card>
  );
}

/** D: progress first. How much of the plan works today, as a bar. */
function Progress({ project }: { project: Project }) {
  const ready = project.features?.ready.length ?? 0;
  const total = ready + (project.features?.planned?.length ?? 0);
  return (
    <Card titleAs="h3" title={project.name} subtitle={<Pills items={project.tags} stage={project.stage} />} footer={<Footer project={project} />}>
      <Text>{project.summary.text}</Text>
      {total > 0 ? (
        <div className="pcv-progress">
          <div className="pcv-progress__head">
            <Text inline className="pcv-label">{ready} of {total} ready</Text>
            {project.started ? <Text inline tone="muted">since {formatMonth(project.started)}</Text> : null}
          </div>
          <div className="pcv-progress__bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={ready}>
            <span style={{ width: `${(ready / total) * 100}%` }} />
          </div>
          <Text tone="muted">
            {project.features?.ready.join(", ")}
            {project.features?.planned?.length ? ` · next: ${project.features.planned.join(", ")}` : ""}
          </Text>
        </div>
      ) : null}
      {project.tech?.length ? <Text tone="muted">Built with {project.tech.join(", ")}</Text> : null}
    </Card>
  );
}

/** E: spec sheet. Summary beside a small table; features in two columns below. */
function SpecSheet({ project }: { project: Project }) {
  return (
    <Card titleAs="h3" title={project.name} footer={<Footer project={project} />}>
      <div className="pcv-spec">
        <Text>{project.summary.text}</Text>
        <table className="pcv-spec__table">
          <tbody>
            {project.stage ? (
              <tr><th scope="row">Stage</th><td>{STAGE_LABELS[project.stage]}</td></tr>
            ) : null}
            {project.started ? (
              <tr><th scope="row">Started</th><td>{formatMonth(project.started)}</td></tr>
            ) : null}
            {project.tech?.length ? (
              <tr><th scope="row">Stack</th><td>{project.tech.join(", ")}</td></tr>
            ) : null}
            {project.tags.length ? (
              <tr><th scope="row">Topics</th><td>{project.tags.join(", ")}</td></tr>
            ) : null}
          </tbody>
        </table>
      </div>
      {project.features ? (
        <div className="pcv-columns">
          <div>
            <Text className="pcv-label">Ready</Text>
            <ul>{project.features.ready.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          {project.features.planned?.length ? (
            <div>
              <Text className="pcv-label">Planned</Text>
              <ul>{project.features.planned.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}

const VARIANTS = [
  { key: "a", name: "A. Facts list", note: "What the PR builds now: stage pill and topic tags, summary, then labeled rows.", Render: FactsList },
  { key: "b", name: "B. Meta line", note: "Least text. Stage, start and tech in one quiet line; playable things as pills.", Render: MetaLine },
  { key: "c", name: "C. Lifecycle track", note: "Where it is in its life, drawn as a track. Tech as pills, features as a checklist.", Render: Lifecycle },
  { key: "d", name: "D. Progress bar", note: "Leads with how much of the plan works today.", Render: Progress },
  { key: "e", name: "E. Spec sheet", note: "Summary beside a small table, features in two columns.", Render: SpecSheet },
];

export default function ProjectCardVariants({ project }: { project: Project }) {
  return (
    <section className="pcv" aria-labelledby="pcv-heading">
      <Heading level={2}>
        <span id="pcv-heading">Card styles (preview only)</span>
      </Heading>
      <Text tone="muted">The same WFH data in five layouts. Pick one and this section goes away before merge.</Text>
      {VARIANTS.map(({ key, name, note, Render }) => (
        <div className="pcv__variant" key={key}>
          <Heading level={3}>{name}</Heading>
          <Text tone="muted">{note}</Text>
          <Render project={project} />
        </div>
      ))}
    </section>
  );
}
