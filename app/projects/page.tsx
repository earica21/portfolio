import type { Metadata } from "next";
import ProjectList from "@/components/ProjectList";

export const metadata: Metadata = { title: "Projects · Emsallinur Arıca" };

export default function ProjectsPage() {
  return (
    <main className="wrap">
      <div className="page-title">
        <h1>Projects</h1>
        <p>Course, team and personal work. Filter by topic.</p>
      </div>
      <ProjectList />
    </main>
  );
}
