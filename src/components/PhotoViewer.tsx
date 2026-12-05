"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";

export function PhotoViewer({ title, photos, children }: {
  title: string;
  photos: { src: string; alt: string }[];
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [index, setIndex] = useState<number>();
  const [loaded, setLoaded] = useState<{ src: string; failed: boolean }>();
  const photo = index === undefined ? undefined : photos[index];
  const status = loaded && loaded.src === photo?.src ? (loaded.failed ? "failed" : "ready") : "loading";

  return <>
    <button ref={trigger} type="button" className="photo-viewer-trigger"
      aria-label={`Perbesar ${photos[0].alt}`} aria-haspopup="dialog" onClick={() => {
        setIndex(0);
        dialog.current?.showModal();
      }}>
      {children}
      <span className="photo-viewer-icon"><Maximize2 size={16} aria-hidden="true" /></span>
    </button>
    <dialog ref={dialog} className="photo-viewer" aria-labelledby={titleId} onClose={() => {
      setIndex(undefined);
      setLoaded(undefined);
      trigger.current?.focus({ preventScroll: true });
    }} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}>
      <button className="photo-viewer-close" type="button" onClick={() => dialog.current?.close()} aria-label="Tutup foto">
        <X size={20} aria-hidden="true" />
      </button>
      <figure className="photo-viewer-panel">
        {photo && <div className="photo-viewer-image">
          {status !== "ready" && <p role="status">{status === "failed" ? "Foto belum bisa dibuka." : "Memuat foto…"}</p>}
          {status !== "failed" && (
            // Full photos use their intrinsic dimensions to size the dialog.
            // eslint-disable-next-line @next/next/no-img-element
            <img key={photo.src} src={photo.src} alt={photo.alt} hidden={status !== "ready"}
              onLoad={() => setLoaded({ src: photo.src, failed: false })}
              onError={() => setLoaded({ src: photo.src, failed: true })} />
          )}
        </div>}
        <figcaption className="photo-viewer-footer">
          <span id={titleId} className="photo-viewer-caption">{title}</span>
          {photos.length > 1 && index !== undefined && <div className="photo-viewer-controls">
            <button type="button" aria-label="Foto sebelumnya" disabled={index === 0} onClick={() => setIndex(index - 1)}><ChevronLeft size={20} aria-hidden="true" /></button>
            <span aria-live="polite">{index + 1} / {photos.length}</span>
            <button type="button" aria-label="Foto berikutnya" disabled={index === photos.length - 1} onClick={() => setIndex(index + 1)}><ChevronRight size={20} aria-hidden="true" /></button>
          </div>}
        </figcaption>
      </figure>
    </dialog>
  </>;
}
