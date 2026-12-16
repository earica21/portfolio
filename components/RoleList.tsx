import type { Role } from "@/data/content";

export default function RoleList({ roles }: { roles: Role[] }) {
  return (
    <div>
      {roles.map((r) => (
        <div className="entry" key={r.org + r.date}>
          <div className="entry-head">
            <h3>
              {r.org} <span>· {r.title}</span>
            </h3>
            <time>{r.date}</time>
          </div>
          <ul>
            {r.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
