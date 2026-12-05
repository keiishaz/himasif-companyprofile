import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { defaultContent, managementPeriod, type Member, type PublicContent } from "@/data/himasif";
import { getDatabase } from "./db";

export const getManagement = cache(async () => {
  const db = getDatabase();
  const management = defaultContent.management;
  if (!db) return management;
  const [settings, officers, photos] = await Promise.all([
    db.leadershipSettings.findUnique({ where: { id: 1 } }),
    db.officer.findMany(),
    db.departmentPhoto.findMany({
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    }),
  ]);
  const bySlot = new Map(officers.map((officer) => [officer.slot, officer]));
  function resolveMember(slot: string, member: Member): Member {
    const saved = bySlot.get(slot);
    if (!saved) return member;
    return {
      ...member,
      name: saved.name,
      photo: saved.photo ?? undefined,
      alternatePhoto: saved.alternatePhoto ?? undefined,
      fullPhoto: saved.fullPhoto ?? undefined,
      fullAlternatePhoto: saved.fullAlternatePhoto ?? undefined,
    };
  }

  return {
    period: settings?.periodLabel ?? managementPeriod,
    leadership: management.leadership.map((member) => resolveMember(member.role, member)),
    departments: management.departments.map((department) => {
      const head = department.head && resolveMember(department.slug, department.head);
      return {
        ...department,
        photos: photos.filter((photo) => photo.division === department.slug),
        head,
      };
    }),
  };
});

export const getPublicContent = cache(async function getPublicContent(): Promise<PublicContent> {
  await connection();
  const db = getDatabase();
  if (!db) return defaultContent;

  const [management, activities] = await Promise.all([
    getManagement(),
    db.activity.findMany({
      where: { published: true },
      orderBy: [{ position: "asc" }, { date: "desc" }, { id: "asc" }],
    }),
  ]);

  return {
    ...defaultContent,
    management,
    activities: activities.map(({ id, title, category, description, body, image, alt, date, url }) => ({
      id, title, category, description, body: body ?? undefined, image: image ?? undefined, alt: alt ?? undefined,
      url: url ?? undefined, date: date?.toISOString().slice(0, 10),
    })),
  };
});
