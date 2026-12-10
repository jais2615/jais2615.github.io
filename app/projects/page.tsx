import Link from "next/link";
import Projects from "../projects";

export const metadata = { title: "Project index", alternates: { canonical: "/projects/" } };

export default function ProjectsPage() {
  return <main className="frame editorial-page" id="main">
    <Link className="back" href="/#experience">Back to work</Link>
    <header className="page-heading">
      <h1>Project index</h1>
      <p>Case studies in software engineering, applied machine learning, and product.</p>
    </header>
    <section id="projects" aria-label="Project case studies">
      <Projects/>
    </section>
  </main>;
}
