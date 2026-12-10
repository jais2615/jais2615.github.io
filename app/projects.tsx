"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { projects } from "./content";

const paths = {
  engineering: {
    label: "Software Engineering",
    resume: "/resumes/software-engineering.pdf",
    picks: [
      ["clockback", "Separates AI evidence extraction from deterministic decisions."],
      ["assignment-autograder", "Combines automated test execution, scoring, and code quality checks."],
      ["news2nifty", "Packages a forecasting pipeline into an end-to-end dashboard."],
    ],
  },
  product: {
    label: "Product",
    resume: "/resumes/product.pdf",
    picks: [
      ["carsync", "Connects a buyer’s vehicle shortlist with dealer follow-up and lead prioritization."],
      ["ixigo-product-strategy", "Turns customer pain points and competitor research into a prioritized roadmap."],
      ["pricesense", "Uses demand profiles and simulated results to evaluate pricing decisions."],
    ],
  },
  data: {
    label: "AI/ML & Data",
    resume: "/resumes/data-science.pdf",
    picks: [
      ["codematch", "Fine-tunes and evaluates a model for semantic code equivalence."],
      ["pricesense", "Uses customer segmentation to test dynamic pricing strategies."],
      ["news2nifty", "Combines news sentiment and market history in a forecasting model."],
    ],
  },
} as const;

type Reader = keyof typeof paths | null;

function ActiveProjects() {
  const reader = useSearchParams().get("for");
  return <ProjectIndex reader={reader === "engineering" || reader === "data" || reader === "product" ? reader : null}/>;
}

export default function Projects() {
  return <Suspense fallback={<ProjectIndex reader={null}/>}><ActiveProjects/></Suspense>;
}

function ProjectIndex({reader}: {reader: Reader}) {
  const path = reader ? paths[reader] : null;
  const picks = new Map<string, string>(path?.picks);
  const visibleProjects = path
    ? Array.from(picks.keys()).flatMap(slug => projects.filter(project => project.slug === slug))
    : projects;

  return <>
    <nav className="reading-paths" aria-label="Project categories">
      <a href="/#projects" aria-current={reader === null ? "true" : undefined}>All projects</a>
      <a href="/?for=engineering#projects" aria-current={reader === "engineering" ? "true" : undefined}>Software Engineering</a>
      <a href="/?for=data#projects" aria-current={reader === "data" ? "true" : undefined}>AI/ML &amp; Data</a>
      <a href="/?for=product#projects" aria-current={reader === "product" ? "true" : undefined}>Product</a>
    </nav>
    {path && <p className="reading-note"><a href={path.resume} download>Download {path.label} résumé</a>.</p>}
    <div className="project-list">{visibleProjects.map(project => <article className="project" key={project.slug}>
      <h3><Link href={`/work/${project.slug}/`}>{project.name}</Link></h3>
      <div>
        <p>{picks.get(project.slug) ?? project.summary}</p>
        <p className="project-meta">{project.category} · {project.date}</p>
      </div>
    </article>)}</div>
  </>;
}
