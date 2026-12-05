export const sections = {
  pengurus: "Pengurus",
  kegiatan: "Kegiatan",
} as const;

export type Section = keyof typeof sections;

export function getSection(value: unknown): Section {
  return value === "kegiatan" ? "kegiatan" : "pengurus";
}
