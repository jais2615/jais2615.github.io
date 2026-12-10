import Link from "next/link";
import { amazon, emailAddress, links, skills } from "./content";
import Projects from "./projects";
import PhotoJournal from "./photo-journal";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <main id="main">
    <section className="hero-band" aria-labelledby="intro"><div className="frame hero">
      <div className="hero-intro">
        <h1 id="intro">Hi, I’m <span>Jaismeen Kaur.</span></h1>
        <p className="hero-lede">I am a final-year Engineering Physics undergraduate at IIT Guwahati, with a keen interest in software engineering, artificial intelligence, and data-driven problem-solving. I enjoy working at the intersection of these fields, where analytical thinking meets creativity and practical problem-solving.</p>
        <div className="hero-links"><Link href="#projects">Browse the work</Link><Link href="#resumes">Download résumé</Link></div>
      </div>
      <figure className="hero-art"><img src="/photography/jaismeen-kaur.jpg" alt="Portrait of Jaismeen Kaur" width="1118" height="1406" fetchPriority="high"/></figure>
    </div></section>
    <section className="frame section work-overview" id="experience">
      <h2>Internship</h2>
      <div className="work-leads">
        <article className="feature">

          <h3>Amazon India</h3>
          <p className="muted">{amazon.context} · {amazon.date}</p>
          <p className="feature-outcome">We automated seven types of reconciliation requests and cut triage from more than five hours to about fifteen minutes. In one production run, the system resolved 83% of queries.</p>
          <Link className="text-link" href="/work/amazon/">Read the Amazon case study</Link>
        </article>
      </div>
    </section>
    <section className="frame section ruled" id="projects">
      <h2>Project index</h2>
      <Projects/>
    </section>
    <section className="research-band" id="research"><div className="frame research-promo">
      <div><p className="eyebrow">Bachelor thesis · Ongoing</p><h2>Can we predict quantum circuit noise?</h2><p>I study how circuit structure and hardware calibration affect the output of near-term quantum circuits.</p><Link className="button light" href="/research/">Explore the research</Link></div>
      <div className="research-aside"><span>0.92626</span><p>R² with hardware-aware features<br/>Source-grouped cross-validation on simulated labels</p></div>
    </div></section>
    <section className="frame section ruled" id="beyond-engineering">
      <h2>A little beyond engineering.</h2>
      <p className="personal-intro">At IIT Guwahati, I helped run photography workshops with Tasveer and played in the inter-hostel football league. I also like a good competitive programming problem. It’s satisfying to find a simpler solution after the first one finally works.</p>
      <PhotoJournal/>
      <dl className="list">
        <div><dt>Finance & Economics Club</dt><dd>Core team · Campus investing and finance initiatives</dd></div>
        <div><dt>Tasveer Photography Club</dt><dd>Organizer · Events and workshops</dd></div>
        <div><dt>Technothlon</dt><dd>Amritsar city representative · School outreach workshops</dd></div>
        <div><dt>Spardha Football</dt><dd>Silver medal · Inter-Hostel Sports League, IIT Guwahati</dd></div>
      </dl>
    </section>
    <section className="frame section about" id="about">
      <div><h2>About me</h2></div>
      <div><p>Studying physics taught me to break unfamiliar problems into smaller questions and test my assumptions. I use the same approach when I build software. I make a small version first, pay attention to where it falls short, and use what I learn to improve it.</p>
      <p>I’m exploring software engineering, AI and machine learning, data science, and analytics roles where I can take a problem from investigation through implementation and evaluation.</p>
      <dl className="education"><div><dt>B.Tech, Engineering Physics · IIT Guwahati</dt><dd>2023–present · 8.00 CGPA</dd></div></dl></div>
      <div className="skills"><h3>Technical capabilities</h3><dl>{skills.map(([category,list,href,name])=><div key={category}><dt>{category}</dt><dd>{list}</dd><dd><Link href={href}>{name}</Link></dd></div>)}</dl></div>
    </section>
    <section className="frame section ruled" id="achievements">
      <p className="eyebrow">Achievements</p><h2>Contests and competitions.</h2>
      <dl className="list">
        <div><dt><a href="https://codeforces.com/profile/jaisx">Codeforces · jaisx</a></dt><dd>Peak rating 1325 · Best global rank 2492 of 25,000+</dd></div>
        <div><dt><a href="https://www.codechef.com/users/jaismeen">CodeChef · jaismeen</a></dt><dd>3-star · Peak rating 1630 · Global rank 271 in Starters 253</dd></div>
        <div><dt><Link href="/work/codematch/">TuneQuest · IITG.ai</Link></dt><dd>Third place in the campus-wide Kaggle hackathon</dd></div>
        <div><dt><a href="https://github.com/jais2615/CarSync">Maruti Suzuki Innovation Hackathon 2026</a></dt><dd>Campus finalist among 50+ teams</dd></div>
        <div><dt>AlgoUniversity Tech Fellowship</dt><dd>Stage 2 selection from 20,000+ applicants</dd></div>
      </dl>
    </section>
    <section className="contact-band" id="contact"><div className="frame contact">
      <div><h2>Let’s have a chat</h2><a href={links.email} className="text-link">{emailAddress}</a><p className="contact-social"><a href={links.linkedin} className="text-link">Let’s connect on LinkedIn</a></p></div>
      <div id="resumes"><h3>Download a résumé</h3><div className="resume-links"><a className="button" href="/resumes/software-engineering.pdf" download>Software Engineering PDF</a><a className="button" href="/resumes/data-science.pdf" download>Data Science PDF</a><a className="button" href="/resumes/product.pdf" download>Product PDF</a></div></div>
    </div></section>
  </main>;
}
