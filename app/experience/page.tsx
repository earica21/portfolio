import type { Metadata } from "next";
import RoleList from "@/components/RoleList";
import { experience, volunteering } from "@/data/content";

export const metadata: Metadata = { title: "Experience · Emsallinur Arıca" };

export default function ExperiencePage() {
  return (
    <main className="wrap">
      <div className="page-title">
        <h1>Experience</h1>
        <p>Internships and part-time roles in mobile, web, backend and security.</p>
      </div>
      <RoleList roles={experience} />
      <section className="block">
        <div className="sec-head">
          <h2>Volunteering &amp; Activities</h2>
        </div>
        <RoleList roles={volunteering} />
      </section>
    </main>
  );
}
