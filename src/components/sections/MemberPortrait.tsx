"use client";

import { useState } from "react";
import Image from "next/image";
import type { Member } from "@/data/himasif";

function rosterFile(src: string) {
  return src.startsWith("/images/pengurus/") ? src.slice("/images/pengurus/".length) : undefined;
}

export function MemberPortrait({ name, photo, alternatePhoto, sizes = "(max-width: 620px) 86px, 130px" }: Member & { sizes?: string }) {
  const [selected, setSelected] = useState(false);
  const [loadedAlternate, setLoadedAlternate] = useState<string>();
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("");
  const faces = (
    <>
      <span className="portrait-base" aria-hidden="true">
        {photo ? <Image src={photo} alt="" fill sizes={sizes} data-roster-photo={rosterFile(photo)} unoptimized={photo.startsWith("/media/")} /> : initials}
      </span>
      {alternatePhoto && (
        <span className="portrait-alt" aria-hidden="true" data-ready={loadedAlternate === alternatePhoto}>
          <Image
            src={alternatePhoto}
            alt=""
            fill
            sizes={sizes}
            data-roster-photo={rosterFile(alternatePhoto)}
            unoptimized={alternatePhoto.startsWith("/media/")}
            onLoad={(event) => {
              if (event.currentTarget.naturalWidth > 0) setLoadedAlternate(alternatePhoto);
            }}
          />
        </span>
      )}
    </>
  );
  if (!alternatePhoto) return <span className="portrait">{faces}</span>;

  return (
    <button
      type="button"
      className="portrait"
      aria-label={`Foto kedua ${name}`}
      aria-pressed={selected}
      onClick={() => setSelected((value) => !value)}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setSelected(false);
      }}
    >
      {faces}
    </button>
  );
}
