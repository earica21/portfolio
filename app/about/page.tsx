import type { Metadata } from "next";
import Education from "@/components/Education";
import { skills } from "@/data/content";

export const metadata: Metadata = { title: "About · Emsallinur Arıca" };

export default function AboutPage() {
  return (
    <main className="wrap">
      <div className="page-title">
        <h1>About</h1>
      </div>
      <div className="prose">
        <p>
          I studied <strong>Computer Science and Engineering</strong> at Koç University on a full merit scholarship,
          with a <strong>Business Administration</strong> double major in progress. I like writing the code and also
          understanding why it is needed.
        </p>
        <p>
          At KoçDigital I worked as both a software engineer and a business analyst on a production MES, so I&apos;m
          used to going from a customer conversation to a specification to a working feature.
        </p>
        <p>
          In high school I took 4th place at RoboChallenge and earned a 2nd-place diploma at a biology olympiad. I
          also built an obstacle course game in Unity for a TÜBİTAK 4006 exhibition.
        </p>
      </div>

      <section className="block">
        <div className="sec-head">
          <h2>Education</h2>
        </div>
        <Education />
      </section>

      <section className="block">
        <div className="sec-head">
          <h2>Skills</h2>
        </div>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.label}>
              <b>{s.label}</b>
              <span>{s.items}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
