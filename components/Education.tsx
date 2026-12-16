import { education } from "@/data/content";

export default function Education({ limit }: { limit?: number }) {
  return (
    <div>
      {education.slice(0, limit).map((e) => (
        <div className="entry" key={e.degree}>
          <div className="entry-head">
            <h3>
              {e.school} <span>· {e.degree}</span>
            </h3>
            <time>{e.date}</time>
          </div>
          <p>{e.note}</p>
        </div>
      ))}
    </div>
  );
}
