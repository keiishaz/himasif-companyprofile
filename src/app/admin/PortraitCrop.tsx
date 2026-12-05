"use client";

import { useEffect, useRef, useState } from "react";
import { SubmitButton } from "./SubmitButton";
import { acceptedPhotoTypes, compressPhoto, encodePhoto, isPhotoType, resizePhoto } from "./photo-upload";

const defaults = { zoom: 100, x: 50, y: 50 };
const controls = [
  { key: "zoom", label: "Perbesar", min: 100, max: 250 },
  { key: "x", label: "Posisi kiri–kanan", min: 0, max: 100 },
  { key: "y", label: "Posisi atas–bawah", min: 0, max: 100 },
] as const;

export function PortraitCrop({ source, fullSource, keepFull, label, save }: {
  source?: string;
  fullSource?: string;
  keepFull?: boolean;
  label: string;
  save: (form: FormData) => Promise<void>;
}) {
  const inputImage = useRef<HTMLImageElement>(null);
  const [picked, setPicked] = useState<File>();
  const [upload, setUpload] = useState<{ input: File; url: string; photo: Blob }>();
  const [size, setSize] = useState<{ width: number; height: number }>();
  const [framing, setFraming] = useState(defaults);
  const [error, setError] = useState("");
  const readyUpload = picked && upload?.input === picked ? upload : undefined;
  const processing = Boolean(picked && !readyUpload);
  const src = picked ? readyUpload?.url : fullSource ?? source;

  useEffect(() => {
    if (!picked) return;
    let active = true;
    let url: string | undefined;
    compressPhoto(picked).then((photo) => {
      if (!active) return;
      url = URL.createObjectURL(photo);
      setUpload({ input: picked, url, photo });
    }).catch(() => {
      if (!active) return;
      setPicked(undefined);
      setError("Foto tidak bisa dibuka. Coba pilih foto lain.");
    });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [picked]);

  useEffect(() => {
    const image = inputImage.current;
    if (!src || !image) return;
    let active = true;
    image.decode().then(() => {
      if (!active) return;
      const { naturalWidth: width, naturalHeight: height } = image;
      if (!width || !height) {
        setError("Foto tidak bisa dibuka. Coba pilih foto lain.");
        return;
      }
      setSize({ width, height });
    }).catch(() => {
      if (active) setError("Foto tidak bisa dibuka.");
    });
    return () => { active = false; };
  }, [src]);

  const crop = size && (() => {
    const side = Math.min(size.width, size.height) * 100 / framing.zoom;
    return { side, left: (size.width - side) * framing.x / 100, top: (size.height - side) * framing.y / 100 };
  })();

  async function submit() {
    const image = inputImage.current;
    if (!image || !crop || processing) return;
    setError("");
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = Math.min(800, Math.max(1, Math.floor(crop.side)));
    const context = canvas.getContext("2d");
    if (!context) {
      setError("Pratinjau foto gagal disiapkan.");
      return;
    }

    const form = new FormData();
    try {
      context.drawImage(image, crop.left, crop.top, crop.side, crop.side, 0, 0, canvas.width, canvas.height);
      form.set("file", await encodePhoto(canvas, .95), "foto-persegi");
      if (keepFull) {
        if (readyUpload) form.set("fullFile", readyUpload.photo, "foto-utuh");
        else if (!fullSource && (image.naturalWidth !== image.naturalHeight || framing.zoom !== 100)) {
          form.set("fullFile", await resizePhoto(image), "foto-utuh");
        }
      }
    } catch {
      setError("Foto belum bisa disiapkan. Coba pilih ulang.");
      return;
    }
    await save(form);
  }

  return (
    <form className="admin-form admin-crop" action={submit}>
      <h4>{label}</h4>
      <div className="admin-crop-preview">
        {src ? (
          // The preview displays original pixels from a local URL and a browser-owned blob URL.
          // eslint-disable-next-line @next/next/no-img-element
          <img ref={inputImage} key={src} src={src} alt="Pratinjau potongan foto" style={crop && size ? {
            width: `${size.width / crop.side * 100}%`,
            left: `${-crop.left / crop.side * 100}%`,
            top: `${-crop.top / crop.side * 100}%`,
          } : { visibility: "hidden" }} />
        ) : <span role={processing ? "status" : undefined}>{processing ? "Menyiapkan foto…" : "Belum ada foto"}</span>}
      </div>
      <label>{source ? "Pilih foto pengganti" : "Pilih foto"}
        <input type="file" accept={acceptedPhotoTypes} onChange={({ currentTarget }) => {
          const file = currentTarget.files?.[0];
          if (!file) return;
          if (!isPhotoType(file)) {
            setError("Pilih foto JPG, PNG, atau WebP.");
            currentTarget.value = "";
            return;
          }
          setSize(undefined);
          setError("");
          setFraming(defaults);
          setPicked(file);
        }} />
      </label>
      {crop && size && <div className="admin-crop-controls">
        {controls.map(({ key, label, min, max }) => (
          <label key={key}>{label}
            <input type="range" min={min} max={max} value={framing[key]}
              disabled={key === "x" ? crop.side >= size.width : key === "y" ? crop.side >= size.height : false}
              onChange={({ currentTarget }) => {
                const value = Number(currentTarget.value);
                setFraming((current) => ({ ...current, [key]: value }));
              }} />
          </label>
        ))}
      </div>}
      {error && <p className="admin-notice admin-error" role="alert">{error}</p>}
      <SubmitButton disabled={!crop || processing}>Simpan {label.toLowerCase()}</SubmitButton>
    </form>
  );
}
