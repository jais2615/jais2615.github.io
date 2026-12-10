import Link from "next/link";
import PhotoJournal from "../photo-journal";

export const metadata = { title: "Photo journal", alternates: { canonical: "/journal/" } };

export default function Journal() {
  return <main className="frame editorial-page journal-page" id="main">
    <Link className="back" href="/#photography">Back to home</Link>
    <header className="page-heading">
      <h1>Through my lens</h1>
      <p>Photographs by Jaismeen Kaur</p>
    </header>
    <PhotoJournal/>
  </main>;
}
