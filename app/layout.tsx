import type { Metadata } from "next";
import Link from "next/link";
import { links } from "./content";
import "./style.css";

const origin = process.env.SITE_URL || "https://jais2615.github.io";
const description = "Jaismeen Kaur, Engineering Physics at IIT Guwahati. Software engineering, applied machine learning, data science and quantum research.";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {default:"Jaismeen Kaur · Engineering Portfolio", template:"%s · Jaismeen Kaur"},
  description,
  openGraph: {type:"website", siteName:"Jaismeen Kaur", title:"Jaismeen Kaur · Engineering Portfolio", description, images:[{url:"/share.png", width:1200,height:630,alt:"Jaismeen Kaur · Engineering Physics, IIT Guwahati"}]},
  twitter: {card:"summary_large_image"},
  icons: {icon:"/icon.svg"}
};

export default function Layout({children}: {children:React.ReactNode}) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top"><div className="frame top-inner">
      <Link className="wordmark" href="/" aria-label="Jaismeen Kaur, home"><span className="monogram" aria-hidden="true">JK</span> Jaismeen Kaur</Link>
      <nav aria-label="Main navigation">
        <Link href="/#experience">Work</Link>
        <Link href="/projects/">Projects</Link>
        <Link href="/research/">Research</Link>
        <Link href="/journal/">Journal</Link>
        <Link href="/about/">About</Link>
        <Link href="/#contact" className="nav-contact">Contact</Link>
      </nav>
    </div></header>
    {children}
    <footer className="frame footer"><Link href="/" className="wordmark"><span className="monogram" aria-hidden="true">JK</span> Jaismeen Kaur</Link><div><a href={links.github}>GitHub</a><a href={links.linkedin}>LinkedIn</a><a href={links.email}>Email</a></div></footer>
  </body></html>;
}
