import type { Metadata } from "next";
import Header from "@/components/Header";
import { links } from "@/data/content";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emsallinur Arıca · Software Engineer",
  description:
    "Software engineer and business analyst. Koç University CS graduate building mobile, web, AI and production systems.",
};

// Sets the saved theme before first paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        {children}
        <footer className="bottom" id="contact">
          <div className="wrap">
            <h2>Contact</h2>
            <p>I&apos;m looking for graduate software engineering roles.</p>
            <div className="links">
              <a href={`mailto:${links.email}`}>{links.email}</a>
              <a href={links.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a href={links.github} target="_blank" rel="noopener">
                GitHub
              </a>
              <a href="/cv.pdf">CV (PDF)</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
