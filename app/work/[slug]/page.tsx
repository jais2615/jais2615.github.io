import Link from "next/link";
import { notFound } from "next/navigation";
import { amazon, projects } from "../../content";
import { Metrics, Steps } from "../../visuals";

const studies = [amazon, ...projects];
type Props = {params:Promise<{slug:string}>};
export function generateStaticParams(){return studies.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props){
  const {slug} = await params;
  const study = studies.find(item=>item.slug===slug);
  if (!study) return {};
  return {title:`${study.name} · ${study.title}`,description:study.summary,alternates:{canonical:`/work/${slug}/`},openGraph:{title:study.name,description:study.summary,url:`/work/${slug}/`,images:["/share.png"]}};
}
export default async function CaseStudy({params}:Props){
  const {slug} = await params;
  const study = studies.find(item=>item.slug===slug);
  if (!study) notFound();
  return <main id="main" className="frame detail">
    <Link className="back" href={slug==="amazon"?"/#experience":"/projects/"}>{slug==="amazon"?"Back to experience":"Back to projects"}</Link>
    <header className="detail-header"><p className="eyebrow">{study.category}</p><h1>{study.name}<em>{study.title}</em></h1><p className="detail-summary">{study.summary}</p><p className="muted">{study.context} · {study.date}</p>
      <div className="actions">{study.repo && <a className="button primary" href={study.repo}>View GitHub repository</a>}{study.deck && <a className="button" href={study.deck}>View project deck</a>}{study.demo && <a className="button" href={study.demo}>Open Streamlit demo</a>}</div>
    </header>
    <Metrics values={study.metrics}/>
    <section className="detail-section"><h2>How it works</h2><Steps steps={study.steps}/></section>
    <div className="detail-columns"><div>{study.sections.map(([title,copy])=><section key={title}><h2>{title}</h2><p>{copy}</p></section>)}</div>
    <aside><h2>{study.toolsHeading ?? "Technologies"}</h2><ul>{study.stack.map(tool=><li key={tool}>{tool}</li>)}</ul></aside></div>
  </main>;
}
