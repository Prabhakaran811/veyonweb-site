"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import type { ProjectImage } from "@/types";
import "./portfolio.css";


export default function ProjectGallery({ images, label }: { images: readonly ProjectImage[]; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const move = (step: number) => {
    setActive((current) => current === null ? null : (current + step + images.length) % images.length);
  };
  const photo = active === null ? undefined : images[active];

  return (
    <>
      <div className="vp-galleryGrid">
        {images.map((image, index) => (
          <button key={image.src} type="button" className="vp-galleryTile vp-reveal" aria-label={`Enlarge photo ${index + 1} of ${images.length}: ${image.alt}`} onClick={(event) => {
            opener.current = event.currentTarget;
            setActive(index);
            dialog.current?.showModal();
          }}>
            <Image {...image} alt={image.alt} sizes="(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 90vw" loading="lazy" className="vp-cover" />
            <span aria-hidden="true"><Maximize2 size={18} /></span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={`${label} photo viewer`}
        className="vp-lightbox"
        onClose={() => { setActive(null); opener.current?.focus(); }}
        onKeyDown={(event) => {
          if (images.length < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="vp-viewerBar">
          <p aria-live="polite">{active !== null && `${active + 1} / ${images.length} — ${photo?.alt}`}</p>
          <button type="button" aria-label="Close photo viewer" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <div className="vp-viewerImage"
          onTouchStart={(event) => {
            const touch = event.changedTouches[0];
            touchStart.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start || images.length < 2) return;
            const touch = event.changedTouches[0];
            const distance = touch.clientX - start.x;
            if (Math.abs(distance) > 45 && Math.abs(distance) > Math.abs(touch.clientY - start.y)) move(distance > 0 ? -1 : 1);
          }}
        >
          {photo && <Image key={photo.src} {...photo} alt={photo.alt} sizes="95vw" className="vp-fullImage" />}
        </div>
        {images.length > 1 && (
          <div className="vp-viewerControls">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
