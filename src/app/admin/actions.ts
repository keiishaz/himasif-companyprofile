"use server";

import sharp from "sharp";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, requireAdmin } from "@/lib/admin-session";
import { requireDatabase } from "@/lib/db";
import { management } from "@/data/himasif";
import type { Section } from "./sections";

const text = (max: number) => z.string().trim().min(1).max(max);
const optional = <T extends z.ZodType>(schema: T) =>
  z.union([z.literal(""), schema]).transform((value) => value === "" ? null : value);
const id = z.uuid();
const http = z.url({ protocol: /^https?$/ }).max(800).refine((value) => {
  const url = new URL(value);
  return Boolean(url.hostname) && !url.username && !url.password;
});
const activityFields = z.object({
  title: text(140),
  category: text(100),
  description: text(3000),
  body: optional(text(20000)),
  alt: optional(text(200)),
  url: optional(http),
  date: optional(z.iso.date()),
  published: z.enum(["0", "1"]).transform((value) => value === "1"),
});

const divisionSlug = z.string().refine((slug) => management.departments.some((division) => division.slug === slug));
const imageFile = z.instanceof(File).refine((file) =>
  file.size > 0 && file.size <= 5 * 1024 ** 2 && ["image/jpeg", "image/png", "image/webp"].includes(file.type));

type Status = "simpan" | "hapus" | "input" | "gambar" | "relasi" | "gagal";

function finish(tab: Section, status: Status, edit?: string): never {
  if (status === "simpan" || status === "hapus") {
    revalidatePath("/");
    revalidatePath(tab === "kegiatan" ? "/kegiatan/[id]" : "/pengurus/[slug]", "page");
  }
  const params = new URLSearchParams({ tab, status });
  if (edit) params.set("edit", edit);
  redirect(`/admin?${params}`);
}

class InvalidImage extends Error {}

function statusOf(error: unknown): Status {
  if (error instanceof InvalidImage) return "gambar";
  if (error instanceof z.ZodError) return "input";
  if (typeof error === "object" && error && "code" in error && ["P2002", "P2003", "P2025"].includes(String(error.code))) return "relasi";
  console.error("Operasi CMS gagal", error instanceof Error ? error.name : "");
  return "gagal";
}

async function prepareImage(value: FormDataEntryValue | null) {
  if (value === null || (value instanceof File && value.size === 0)) return null;
  try {
    const file = imageFile.parse(value);
    const source = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 20_000_000, failOn: "error" });
    const metadata = await source.metadata();
    if (!metadata.format || !["jpeg", "png", "webp"].includes(metadata.format) || (metadata.pages ?? 1) > 1) {
      throw new InvalidImage();
    }
    const { data, info: { width, height } } = await source
      .autoOrient().resize(1680, 1200, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
    if (data.byteLength > 1_500_000) throw new InvalidImage();
    return { width, height, asset: { name: file.name.slice(0, 140), content: new Uint8Array(data) } };
  } catch {
    throw new InvalidImage();
  }
}

export async function saveLeadershipPeriod(form: FormData) {
  await requireAdmin();
  try {
    const periodLabel = text(110).parse(form.get("periodLabel"));
    await requireDatabase().leadershipSettings.update({ where: { id: 1 }, data: { periodLabel } });
  } catch (error) {
    finish("pengurus", statusOf(error));
  }
  finish("pengurus", "simpan");
}

export async function saveOfficer(slot: string, form: FormData) {
  await requireAdmin();
  const defaults = officerDefaults(slot);
  if (!defaults) finish("pengurus", "input");
  try {
    const name = text(110).parse(form.get("name"));
    await requireDatabase().officer.upsert({
      where: { slot },
      create: { slot, name, photo: defaults.photo, alternatePhoto: defaults.alternatePhoto },
      update: { name },
    });
  } catch (error) {
    finish("pengurus", statusOf(error), slot);
  }
  finish("pengurus", "simpan", slot);
}

function officerDefaults(slot: string) {
  return management.departments.find((item) => item.slug === slot)?.head
    ?? management.leadership.find((member) => member.role === slot);
}

export async function saveOfficerPhoto(slot: string, face: "photo" | "alternatePhoto", form: FormData) {
  await requireAdmin();
  const defaults = officerDefaults(slot);
  if (!defaults || (face !== "photo" && face !== "alternatePhoto")) finish("pengurus", "input");
  try {
    const prepared = await prepareImage(form.get("file"));
    if (!prepared || prepared.width !== prepared.height) throw new InvalidImage();
    const full = await prepareImage(form.get("fullFile"));
    const where = { slot };
    await requireDatabase().$transaction(async (tx) => {
      if (face === "alternatePhoto") {
        const current = await tx.officer.findUnique({ where, select: { photo: true } });
        if (!(current ? current.photo : defaults.photo)) throw new InvalidImage();
      }
      const stored = await tx.mediaAsset.create({ data: prepared.asset, select: { id: true } });
      const original = full && await tx.mediaAsset.create({ data: full.asset, select: { id: true } });
      const fullField = face === "photo" ? "fullPhoto" : "fullAlternatePhoto";
      const photo = { [face]: `/media/${stored.id}`, [fullField]: original ? `/media/${original.id}` : undefined };
      await tx.officer.upsert({
        where,
        create: { slot, name: defaults.name, photo: defaults.photo, alternatePhoto: defaults.alternatePhoto, ...photo },
        update: photo,
      });
    });
  } catch (error) {
    finish("pengurus", statusOf(error), slot);
  }
  finish("pengurus", "simpan", slot);
}

export async function deleteAlternateOfficerPhoto(slot: string) {
  await requireAdmin();
  const defaults = officerDefaults(slot);
  if (!defaults) finish("pengurus", "input");
  try {
    await requireDatabase().officer.upsert({
      where: { slot },
      create: { slot, name: defaults.name, photo: defaults.photo, alternatePhoto: null },
      update: { alternatePhoto: null, fullAlternatePhoto: null },
    });
  } catch (error) {
    finish("pengurus", statusOf(error), slot);
  }
  finish("pengurus", "hapus", slot);
}

export async function deleteActivityPhoto(activityId: string) {
  await requireAdmin();
  try {
    await requireDatabase().activity.update({ where: { id: id.parse(activityId) }, data: { image: null } });
  } catch (error) {
    finish("kegiatan", statusOf(error), activityId);
  }
  finish("kegiatan", "hapus", activityId);
}

export async function saveDepartmentPhoto(division: string, photoId: string | null, form: FormData) {
  await requireAdmin();
  try {
    const target = { division: divisionSlug.parse(division) };
    const photo = await prepareImage(form.get("file"));
    if (!photo || photo.width !== photo.height) throw new InvalidImage();
    const full = await prepareImage(form.get("fullFile"));
    const { asset, width, height } = photo;
    await requireDatabase().$transaction(async (tx) => {
      const stored = await tx.mediaAsset.create({ data: asset, select: { id: true } });
      const original = full && await tx.mediaAsset.create({ data: full.asset, select: { id: true } });
      const data = { src: `/media/${stored.id}`, fullSrc: original ? `/media/${original.id}` : undefined, width, height };
      if (photoId) await tx.departmentPhoto.update({ where: { id: id.parse(photoId), ...target }, data });
      else await tx.departmentPhoto.create({ data: { ...target, ...data } });
    });
  } catch (error) {
    finish("pengurus", statusOf(error), division);
  }
  finish("pengurus", "simpan", division);
}

export async function deleteDepartmentPhoto(division: string, photoId: string) {
  await requireAdmin();
  try {
    await requireDatabase().departmentPhoto.delete({
      where: { id: id.parse(photoId), division: divisionSlug.parse(division) },
    });
  } catch (error) {
    finish("pengurus", statusOf(error), division);
  }
  finish("pengurus", "hapus", division);
}

export async function saveActivity(activityId: string | null, form: FormData) {
  await requireAdmin();
  try {
    const { date, ...fields } = activityFields.parse(Object.fromEntries(form));
    const prepared = await prepareImage(form.get("file"));
    const db = requireDatabase();
    await db.$transaction(async (tx) => {
      const stored = prepared && await tx.mediaAsset.create({ data: prepared.asset, select: { id: true } });
      const image = stored ? `/media/${stored.id}` : undefined;
      const data = { ...fields, date: date ? new Date(date) : null, image };
      if (activityId) await tx.activity.update({ where: { id: id.parse(activityId) }, data });
      else await tx.activity.create({ data });
    });
  } catch (error) {
    finish("kegiatan", statusOf(error), activityId ?? "baru");
  }
  finish("kegiatan", "simpan");
}

export async function deleteActivity(activityId: string) {
  await requireAdmin();
  try {
    await requireDatabase().activity.delete({ where: { id: id.parse(activityId) } });
  } catch (error) {
    finish("kegiatan", statusOf(error), activityId);
  }
  finish("kegiatan", "hapus");
}

export async function logout() {
  await endSession();
  redirect("/login");
}
