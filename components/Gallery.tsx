'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { FieldPhoto } from '@/lib/systems';
import { IconArrow, IconClose } from './icons';

/** Mreža fotografija s terena; klik otvara uvećanu fotografiju (strelice listaju, Esc zatvara). */
export default function Gallery({ photos }: { photos: FieldPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (current === null) {
      if (d.open) d.close();
    } else if (!d.open) {
      d.showModal();
    }
  }, [current]);

  const step = (delta: number) =>
    setCurrent((i) => (i === null ? i : (i + delta + photos.length) % photos.length));

  const photo = current === null ? null : photos[current];

  return (
    <>
      <div className="gallery">
        {photos.map((p, i) => (
          <figure key={p.src} className="shot">
            <button
              type="button"
              className="shot__btn"
              onClick={() => setCurrent(i)}
              aria-label={`Povećaj fotografiju: ${p.caption}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 50vw, 290px" />
              <span className="shot__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </button>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Fotografija s terena"
        onClose={() => setCurrent(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setCurrent(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        {photo && (
          <figure className="lightbox__figure">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="94vw"
              className="lightbox__img"
            />
            <figcaption className="lightbox__caption">
              {current! + 1} / {photos.length} · {photo.caption}
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__btn lightbox__btn--close" onClick={() => setCurrent(null)} aria-label="Zatvori">
          <IconClose />
        </button>
        <button type="button" className="lightbox__btn lightbox__btn--prev" onClick={() => step(-1)} aria-label="Prethodna fotografija">
          <IconArrow />
        </button>
        <button type="button" className="lightbox__btn lightbox__btn--next" onClick={() => step(1)} aria-label="Sljedeća fotografija">
          <IconArrow />
        </button>
      </dialog>
    </>
  );
}
