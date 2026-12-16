import Link from "next/link";
import Avatar from "@/components/Avatar";
import Education from "@/components/Education";
import ProjectItem from "@/components/ProjectItem";
import RoleList from "@/components/RoleList";
import { experience, links, projects } from "@/data/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <main className="wrap">
      <div className="hero">
        <div>
          <div className="eyebrow">Software engineer · Istanbul</div>
          <h1>
            I&apos;m Emsallinur. I build software and work out <span className="hl">what it should do</span>.
          </h1>
          <p className="lead">
            Computer Science graduate from Koç University with a Business Administration double major in progress.
            I&apos;ve shipped mobile apps, dashboards and microservices, and worked with customers on what to build.
          </p>
          <p className="lead">
            I also build with LLMs, including retrieval-augmented generation, and I&apos;m looking for a graduate
            software engineering role.
          </p>
          <div className="links">
            <a href="/cv.pdf">CV</a>
            <a href={links.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
        </div>
        <Avatar />
      </div>

      <section className="block">
        <div className="sec-head">
          <h2>Education</h2>
          <Link href="/about">More</Link>
        </div>
        <Education limit={2} />
      </section>

      <section className="block">
        <div className="sec-head">
          <h2>Selected projects</h2>
          <Link href="/projects">All projects</Link>
        </div>
        {featured.map((p) => (
          <ProjectItem key={p.slug} p={p} />
        ))}
      </section>

      <section className="block">
        <div className="sec-head">
          <h2>Recent experience</h2>
          <Link href="/experience">Full history</Link>
        </div>
        <RoleList roles={experience.slice(0, 2)} />
      </section>
    </main>
  );
}
