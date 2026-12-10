import Link from "next/link";
import { amazon, emailAddress, links, projects } from "./content";
import Projects from "./projects";

export const metadata = { alternates: { canonical: "/" } };

const featured = projects.filter(project => project.slug === "clockback" || project.slug === "codematch");
const previewSlugs = new Set(["assignment-autograder", "pricesense", "news2nifty"]);
const additionalProjects = projects.filter(project => previewSlugs.has(project.slug));

export default function Home() {
  return <main id="main">
    <section className="frame masthead" aria-labelledby="intro">
      <p className="eyebrow masthead-kicker">Engineering Physics <span aria-hidden="true">/</span> IIT Guwahati</p>
      <h1 id="intro">Jaismeen Kaur</h1>
      <div className="opening-spread">
        <figure className="opening-photo">
          <img src="/photography/sunset-on-the-water.webp" alt="A small boat crosses the water at sunset" width="1600" height="1200" fetchPriority="high"/>
          <figcaption><span>Sunset on the water</span><Link href="/journal/">From my photo journal</Link></figcaption>
        </figure>
        <div className="opening-note">
          <p>I’m a final-year Engineering Physics student at IIT Guwahati, working across software engineering, AI/ML, and data.</p>
          <div className="opening-links">
            <Link className="button primary" href="#experience">Explore my work <span aria-hidden="true">↓</span></Link>
            <Link className="text-link" href="#resumes">Résumés</Link>
          </div>
        </div>
      </div>
    </section>

    <section className="frame section work-section" id="experience" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Work in practice</h2>
        <Link className="text-link" href="/projects/">Browse all projects</Link>
      </div>
      <article className="internship-spread">
        <div className="internship-copy">
          <p className="eyebrow">Amazon India · SDE internship</p>
          <h3>From reconciliation<br className="wide-break"/> requests to resolution.</h3>
          <p>At Amazon, I built an LLM-powered workflow for seven types of reconciliation requests. It brought triage time down to about fifteen minutes.</p>
          <Link className="text-link" href="/work/amazon/">Read the Amazon case study</Link>
        </div>
        <dl className="internship-proof">
          <div><dt>Reconciliation triage time</dt><dd>5+ hrs <span>→</span> ~15 min</dd></div>
          <div><dt>Resolution in a production run</dt><dd>83%</dd></div>
        </dl>
      </article>
      <section className="project-excerpts" id="projects" aria-label="Projects">
        <Projects compact>
          <div className="work-notes">
            {featured.map(project => <article key={project.slug}>
              <p className="eyebrow">{project.category}</p>
              <h3><Link href={`/work/${project.slug}/`}>{project.name}</Link></h3>
              <p>{project.summary}</p>
            </article>)}
          </div>
          <ul className="more-work" aria-label="More projects">
            {additionalProjects.map(project => <li key={project.slug}>
              <Link href={`/work/${project.slug}/`}>{project.name}</Link>
              <span>{project.title}</span>
            </li>)}
          </ul>
          <nav className="index-links" aria-label="Browse project categories">
            <Link href="/projects/">Project index</Link>
            <Link href="/projects/?for=engineering#projects">Software Engineering</Link>
            <Link href="/projects/?for=data#projects">AI/ML &amp; Data</Link>
            <Link href="/projects/?for=product#projects">Product</Link>
          </nav>
        </Projects>
      </section>
    </section>

    <section className="research-band" id="research" aria-labelledby="research-title">
      <div className="frame research-promo">
        <div>
          <p className="eyebrow">Bachelor thesis · Ongoing</p>
          <h2 id="research-title">Can we predict quantum circuit noise?</h2>
          <p>I study how circuit structure and hardware calibration affect the output of near-term quantum circuits.</p>
          <Link className="text-link" href="/research/">Explore the research</Link>
        </div>
        <figure className="research-aside">
          <span>0.92626</span>
          <figcaption>R² with hardware-aware features<br/>Source-grouped cross-validation on simulated labels</figcaption>
        </figure>
      </div>
    </section>

    <section className="frame section journal-preview" id="photography" aria-labelledby="journal-title">
      <div className="journal-preview-heading">
        <h2 id="journal-title">Through my lens</h2>
        <p>I helped organise workshops with Tasveer, IIT Guwahati’s photography club. This is a small collection of my own frames.</p>
        <Link className="text-link" href="/journal/">Open the photo journal</Link>
      </div>
      <figure className="journal-preview-tall">
        <Link href="/journal/#bougainvillea"><img src="/photography/bougainvillea.webp" alt="Pink bougainvillea beside a path" width="1440" height="1581" loading="lazy"/></Link>
        <figcaption>Bougainvillea by the path</figcaption>
      </figure>
      <figure className="journal-preview-wide">
        <Link href="/journal/#mountain-valley"><img src="/photography/mountain-valley.webp" alt="Sunlit slopes frame a wooded mountain valley" width="1080" height="806" loading="lazy"/></Link>
        <figcaption>A valley in layers</figcaption>
      </figure>
    </section>

    <section className="about-preview-band" id="beyond-engineering">
      <div className="frame about-preview" id="about">
        <img src="/photography/jaismeen-kaur.jpg" alt="Portrait of Jaismeen Kaur" width="1118" height="1406" loading="lazy"/>
        <div>
          <h2>A little about me</h2>
          <p>Physics taught me to test my assumptions. I bring that habit to building software and to figuring out why a competitive programming solution works. At IIT Guwahati, I also played inter-hostel football and helped organise photography workshops.</p>
          <div className="opening-links">
            <Link className="text-link" href="/about/">More about me</Link>
            <Link className="text-link" id="achievements" href="/about/#achievements">Contests &amp; achievements</Link>
          </div>
        </div>
      </div>
    </section>

    <section className="frame contact" id="contact">
      <div>
        <h2>Let’s have a chat</h2>
        <a href={links.email} className="text-link">{emailAddress}</a>
        <p className="contact-social"><a href={links.linkedin} className="text-link">Let’s connect on LinkedIn</a></p>
      </div>
      <div id="resumes">
        <h3>Download a résumé</h3>
        <ul className="resume-links">
          <li><a href="/resumes/software-engineering.pdf" download>Software Engineering <span>PDF</span></a></li>
          <li><a href="/resumes/data-science.pdf" download>Data Science <span>PDF</span></a></li>
          <li><a href="/resumes/product.pdf" download>Product <span>PDF</span></a></li>
        </ul>
      </div>
    </section>
  </main>;
}
