"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { photographs } from "./photography";
import { PhotoLightbox } from "./photo-lightbox";

const interval = 5000;

export default function PhotoJournal() {
  const [active, setActive] = useState(0);
  const [playPreference, setPlayPreference] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const slide = useRef<HTMLDivElement>(null);
  const count = photographs.length;
  const playing = playPreference ?? !reducedMotion;
  const rotating = playing && inView && !hovered && pageVisible && count > 1;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motion.matches);
    const syncVisibility = () => setPageVisible(document.visibilityState === "visible");
    syncMotion();
    syncVisibility();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.35), { threshold: 0.35 });
    if (slide.current) observer.observe(slide.current);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const strip = slide.current;
    if (!rotating || !strip) return;
    const next = strip.children[(active + 1) % count] as HTMLElement;
    const timer = window.setTimeout(() => {
      strip.scrollTo({ left: next.offsetLeft, behavior: reducedMotion ? "instant" : "smooth" });
    }, interval);
    return () => window.clearTimeout(timer);
  }, [active, count, reducedMotion, rotating]);

  function select(index: number) {
    const strip = slide.current;
    if (!strip) return;
    const item = strip.children[(index + count) % count] as HTMLElement;
    setPlayPreference(false);
    strip.scrollTo({ left: item.offsetLeft, behavior: reducedMotion ? "instant" : "smooth" });
  }

  function syncActivePhoto() {
    const strip = slide.current;
    if (!strip) return;
    const closest = Array.from(strip.children).reduce((nearest, child, index) => {
      const left = (child as HTMLElement).offsetLeft;
      return Math.abs(left - strip.scrollLeft) < Math.abs((strip.children[nearest] as HTMLElement).offsetLeft - strip.scrollLeft)
        ? index : nearest;
    }, 0);
    setActive(closest);
  }

  return <section className="photo-journal" aria-labelledby="photo-title" id="photography">
    <h3 id="photo-title">Peep into my photo journal</h3>
    {count ? <>
      {count > 1 && <div className="journal-controls">
        <button type="button" className="button journal-play" aria-controls="journal-slide" onClick={() => setPlayPreference(!playing)}>
          {playing ? "Pause slideshow" : "Play slideshow"}
        </button>
        <div className="journal-arrows" aria-label="Browse photos">
          <button type="button" className="button" aria-label="Previous photo" aria-controls="journal-slide" onClick={() => select(active - 1)}>‹</button>
          <button type="button" className="button" aria-label="Next photo" aria-controls="journal-slide" onClick={() => select(active + 1)}>›</button>
        </div>
      </div>}
      <div ref={slide} className="journal-strip" id="journal-slide"
        style={{ "--last-ratio": photographs[count - 1].aspectRatio } as CSSProperties}
        onScroll={syncActivePhoto}
        onTouchStart={() => setPlayPreference(false)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setPlayPreference(false)}
      >
        {photographs.map(photo => <div className="journal-item" key={photo.src} style={{ "--photo-ratio": photo.aspectRatio } as CSSProperties}>
          <PhotoLightbox photo={photo}/>
        </div>)}
      </div>
      {count > 1 && <div className="journal-pagination">
        <div className="journal-dots" role="group" aria-label="Go to photo">
          {photographs.map((photo, index) => <button key={photo.src} type="button"
            aria-label={`Photo ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            aria-controls="journal-slide"
            onClick={() => select(index)}
          />)}
        </div>
        <span aria-live={rotating ? "off" : "polite"}>{active + 1} / {count}</span>
      </div>}
    </> : <p>My photo journal, coming soon.</p>}
  </section>;
}
