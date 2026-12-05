import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

function checkResumeExists(): boolean {
  const resumePath = path.join(process.cwd(), "public", "resume.pdf");
  return fs.existsSync(resumePath);
}

export default function HomePage() {
  const resumeAvailable = checkResumeExists();

  return (
    <>
      <Navbar resumeAvailable={resumeAvailable} />
      <main id="main-content" className="flex-1">
        <Hero resumeAvailable={resumeAvailable} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact resumeAvailable={resumeAvailable} />
      </main>
      <Footer />
    </>
  );
}
