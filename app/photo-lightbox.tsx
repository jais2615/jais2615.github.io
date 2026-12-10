"use client";

import { useId, useRef } from "react";
import type { Photograph } from "./photography";

export function PhotoLightbox({photo}: {photo: Photograph}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const label = useId();

  return <figure className="journal-photo" id={photo.id}>
    <button type="button" className="photo-trigger" aria-label={`Enlarge photograph: ${photo.caption}`} onClick={() => dialog.current?.showModal()}>
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
    </button>
    <figcaption>{photo.caption}</figcaption>
    <dialog className="photo-dialog" ref={dialog} aria-labelledby={label}>
      <form method="dialog"><button className="button" autoFocus>Close photo</button></form>
      <figure>
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
        <figcaption id={label}>{photo.caption}</figcaption>
      </figure>
    </dialog>
  </figure>;
}
