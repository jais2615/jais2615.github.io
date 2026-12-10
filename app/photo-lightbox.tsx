"use client";

import { useId, useRef } from "react";
import type { Photograph } from "./photography";

export function PhotoLightbox({photo}: {photo: Photograph}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const label = useId();

  return <figure className="journal-photo">
    <button type="button" className="photo-trigger" aria-label={`Enlarge photograph: ${photo.alt}`} onClick={() => dialog.current?.showModal()}>
      <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/>
    </button>
    <dialog className="photo-dialog" ref={dialog} aria-labelledby={label}>
      <h3 className="sr-only" id={label}>{photo.alt}</h3>
      <form method="dialog"><button className="button" autoFocus>Close photo</button></form>
      <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/>
    </dialog>
  </figure>;
}
