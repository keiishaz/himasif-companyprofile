"use client";

import { useState, type ReactNode } from "react";
import { compressPhoto, isPhotoType } from "./photo-upload";

export function ActivityForm({ save, children }: { save: (form: FormData) => Promise<void>; children: ReactNode }) {
  const [error, setError] = useState("");

  async function submit(form: FormData) {
    setError("");
    const file = form.get("file");
    if (file instanceof File && file.size > 0) {
      if (!isPhotoType(file)) {
        setError("Pilih foto JPG, PNG, atau WebP.");
        return;
      }
      try {
        form.set("file", await compressPhoto(file), file.name);
      } catch {
        setError("Foto tidak bisa dibuka. Coba pilih foto lain.");
        return;
      }
    }
    await save(form);
  }

  return <form className="admin-form" action={submit} onReset={(event) => event.preventDefault()}>
    {error && <p className="admin-notice admin-error" role="alert">{error}</p>}
    {children}
  </form>;
}
