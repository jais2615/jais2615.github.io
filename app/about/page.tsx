import Link from "next/link";
import { skills } from "../content";

export const metadata = { title: "About", alternates: { canonical: "/about/" } };

export default function About() {
  return <main className="frame editorial-page" id="main">
    <Link className="back" href="/#about">Back to home</Link>
    <header className="page-heading">
      <h1>About me</h1>
      <p>Engineering Physics at IIT Guwahati, with work across software, AI/ML, and data.</p>
    </header>

    <div className="bio-spread">
      <img src="/photography/jaismeen-kaur.jpg" width="1118" height="1406" alt="Portrait of Jaismeen Kaur"/>
      <div>
        <p>Studying physics taught me to break unfamiliar problems into smaller questions and test my assumptions. I use the same approach when I build software. I make a small version first, pay attention to where it falls short, and use what I learn to improve it.</p>
        <p>I’m exploring software engineering, AI and machine learning, data science, and analytics roles where I can take a problem from investigation through implementation and evaluation.</p>
        <dl className="education"><div><dt>B.Tech, Engineering Physics · IIT Guwahati</dt><dd>2023–present · 8.00 CGPA</dd></div></dl>
      </div>
    </div>

    <section className="editorial-section skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Technical capabilities</h2>
      <dl>{skills.map(([category, list, href, name]) => <div key={category}><dt>{category}</dt><dd>{list}</dd><dd><Link href={href}>{name}</Link></dd></div>)}</dl>
    </section>

    <section className="editorial-section" id="achievements">
      <h2>Contests and achievements</h2>
      <dl className="list">
        <div><dt><a href="https://codeforces.com/profile/jaisx">Codeforces · jaisx</a></dt><dd>Peak rating 1325 · Best global rank 2492 of 25,000+</dd></div>
        <div><dt><a href="https://www.codechef.com/users/jaismeen">CodeChef · jaismeen</a></dt><dd>3-star · Peak rating 1630 · Global rank 271 in Starters 253</dd></div>
        <div><dt><Link href="/work/codematch/">TuneQuest · IITG.ai</Link></dt><dd>Third place in the campus-wide Kaggle hackathon</dd></div>
        <div><dt><a href="https://github.com/jais2615/CarSync">Maruti Suzuki Innovation Hackathon 2026</a></dt><dd>Campus finalist among 50+ teams</dd></div>
        <div><dt>AlgoUniversity Tech Fellowship</dt><dd>Stage 2 selection from 20,000+ applicants</dd></div>
      </dl>
    </section>

    <section className="editorial-section" id="beyond-engineering">
      <h2>Beyond engineering</h2>
      <p>I enjoy a good competitive programming problem and the chance to find a simpler solution after the first one works. Around campus, football, photography and outreach have given me other ways to learn.</p>
      <dl className="list">
        <div><dt>Finance &amp; Economics Club</dt><dd>Core team · Campus investing and finance initiatives</dd></div>
        <div><dt><Link href="/journal/">Tasveer Photography Club</Link></dt><dd>Organizer · Events and workshops</dd></div>
        <div><dt>Technothlon</dt><dd>Amritsar city representative · School outreach workshops</dd></div>
        <div><dt>Spardha Football</dt><dd>Silver medal · Inter-Hostel Sports League, IIT Guwahati</dd></div>
      </dl>
    </section>
  </main>;
}
