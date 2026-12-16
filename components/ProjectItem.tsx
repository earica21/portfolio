import type { Project } from "@/data/content";

export default function ProjectItem({ p }: { p: Project }) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h3>{p.title}</h3>
        <span className="meta">{p.course ? `${p.category} · ${p.course}` : p.category}</span>
      </div>
      <p>{p.summary}</p>
      {p.role && (
        <p>
          <b>My part:</b> {p.role}
        </p>
      )}
      {p.outcome && (
        <p>
          <b>Result:</b> {p.outcome}
        </p>
      )}
      <div className="stack">{p.tags.join(" · ")}</div>
      {p.draft && <div className="draft">Placeholder text, will be replaced with report details.</div>}
    </article>
  );
}
