import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, LogOut, UsersRound } from "lucide-react";
import { Logos } from "@/components/Logos";
import { requireAdmin } from "@/lib/admin-session";
import { logout } from "./actions";
import { Editors } from "./Editors";
import { getSection, sections } from "./sections";
import { SubmitButton } from "./SubmitButton";
import "./admin.css";

export const metadata: Metadata = {
  title: "Kelola situs HIMASIF",
  robots: { index: false, follow: false },
};

const messages = {
  simpan: "Perubahan tersimpan.",
  hapus: "Data dihapus.",
  input: "Periksa kembali isian formulir.",
  gambar: "Foto belum bisa disimpan. Coba pilih foto JPG, PNG, atau WebP lain.",
  relasi: "Data sudah berubah. Buka kembali daftar dan coba lagi.",
  gagal: "Perubahan belum tersimpan. Coba lagi.",
};
const icons = { pengurus: UsersRound, kegiatan: CalendarDays };

export default async function Admin({ searchParams }: PageProps<"/admin">) {
  const admin = await requireAdmin();
  const parameters = await searchParams;
  const tab = getSection(parameters.tab);
  const edit = parameters.tab !== "periode" && typeof parameters.edit === "string" && parameters.edit.length <= 100 ? parameters.edit : undefined;
  const status = typeof parameters.status === "string" && Object.hasOwn(messages, parameters.status)
    ? parameters.status as keyof typeof messages
    : undefined;

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="admin-brand">
          <Logos decorative />
          <span>HIMASIF <small>Universitas Bengkulu</small></span>
        </div>
        <div className="admin-header-actions">
          <span>{admin.email}</span>
          <Link className="admin-secondary" href="/">Lihat situs <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <form action={logout}>
            <SubmitButton className="admin-secondary" busy="Keluar…"><LogOut size={16} aria-hidden="true" /> Keluar</SubmitButton>
          </form>
        </div>
      </header>
      <div className="admin-grid">
        <nav className="admin-nav" aria-label="Bagian pengelolaan">
          {(Object.keys(sections) as (keyof typeof sections)[]).map((id) => {
            const Icon = icons[id];
            return <Link key={id} href={`/admin?tab=${id}`} aria-current={id === tab ? "page" : undefined}>
              <Icon size={19} aria-hidden="true" /> {sections[id]}
            </Link>;
          })}
        </nav>
        <main key={`${tab}/${edit ?? ""}`} className="admin-panel" aria-labelledby="admin-section" tabIndex={0}>
          <h1 id="admin-section">{sections[tab]}</h1>
          {status && <p className={`admin-notice ${status === "simpan" || status === "hapus" ? "" : "admin-error"}`} role="status">{messages[status]}</p>}
          <Editors tab={tab} edit={edit} />
        </main>
      </div>
    </div>
  );
}
