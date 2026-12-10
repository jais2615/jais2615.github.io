import { photographs } from "./photography";
import { PhotoLightbox } from "./photo-lightbox";

export default function PhotoJournal() {
  return <div className="journal-gallery">
    {photographs.map(photo => <PhotoLightbox key={photo.id} photo={photo}/>)}
  </div>;
}
