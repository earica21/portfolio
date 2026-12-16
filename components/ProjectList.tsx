"use client";

import { useState } from "react";
import { projects, type Category } from "@/data/content";
import ProjectItem from "./ProjectItem";

const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as ("All" | Category)[];

export default function ProjectList() {
  const [cat, setCat] = useState<"All" | Category>("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div className="filters">
        {cats.map((c) => (
          <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div>
        {shown.map((p) => (
          <ProjectItem key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
