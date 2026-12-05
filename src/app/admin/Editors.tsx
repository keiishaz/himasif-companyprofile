import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Pencil, Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import type { Department, Member } from "@/data/himasif";
import { requireDatabase } from "@/lib/db";
import { getManagement } from "@/lib/public-content";
import { deleteActivity, deleteActivityPhoto, deleteAlternateOfficerPhoto, deleteDepartmentPhoto, saveActivity, saveDepartmentPhoto, saveLeadershipPeriod, saveOfficer, saveOfficerPhoto } from "./actions";
import type { Section } from "./sections";
import { SubmitButton } from "./SubmitButton";
import { PortraitCrop } from "./PortraitCrop";
import { ActivityForm } from "./ActivityForm";
import { acceptedPhotoTypes } from "./photo-upload";

function RemoveRecord({ label, action }: { label: string; action: () => Promise<void> }) {
  return (
    <details className="admin-delete">
      <summary><Trash2 size={15} aria-hidden="true" /> {label}</summary>
      <form action={action}>
        <p>Hapus dari situs?</p>
        <SubmitButton className="admin-danger" busy="Menghapus…">Ya, hapus</SubmitButton>
      </form>
    </details>
  );
}

const rosterPath = "/admin?tab=pengurus";

function OfficerRow({ label, slot, member, division }: {
  label: string; slot: string; member: Member; division?: Department;
}) {
  return (
    <li className="admin-entry">
      <Link className="admin-entry-summary" href={`${rosterPath}&edit=${encodeURIComponent(slot)}`}>
        <span className="admin-avatar">
          {member.photo
            ? <Image src={member.photo} width={88} height={88} alt="" unoptimized />
            : member.name.slice(0, 1)}
        </span>
        <span className="admin-entry-name"><strong>{label}</strong><small>{member.name}</small></span>
        {division && <span className="admin-count">{division.photos.length} foto galeri</span>}
        <span className="admin-row-link">Sunting <ArrowRight aria-hidden="true" size={16} /></span>
      </Link>
    </li>
  );
}

function OfficerEditor({ slot, member, division }: { slot: string; member: Member; division?: Department }) {
  return (
    <div className="admin-stage admin-officer">
      <Link className="admin-back" href={rosterPath}><ArrowLeft size={17} aria-hidden="true" /> Daftar pengurus</Link>
      <h3>{division ? `Kepala Divisi ${division.abbreviation ?? division.name}` : member.role}</h3>

      <form className="admin-form admin-officer-name" action={saveOfficer.bind(null, slot)}>
        <label>Nama
          <input name="name" maxLength={110} defaultValue={member.name} required />
        </label>
        <SubmitButton>Simpan nama</SubmitButton>
      </form>

      <section className="admin-block" aria-labelledby="admin-portraits">
        <h4 id="admin-portraits">Foto profil</h4>
        <p className="admin-subtle">Atur bingkai persegi sebelum menyimpan. Foto kedua terlihat saat kartu diarahkan atau diketuk.</p>
        <div className="admin-photo-grid">
          <PortraitCrop key={`utama:${member.photo}`} source={member.photo} fullSource={member.fullPhoto} keepFull={Boolean(division)} label="Foto utama" save={saveOfficerPhoto.bind(null, slot, "photo")} />
          {member.photo && <div className="admin-alternate">
            <PortraitCrop key={`kedua:${member.alternatePhoto}`} source={member.alternatePhoto} fullSource={member.fullAlternatePhoto} keepFull={Boolean(division)} label="Foto kedua" save={saveOfficerPhoto.bind(null, slot, "alternatePhoto")} />
            {member.alternatePhoto && <RemoveRecord label="Hapus foto kedua" action={deleteAlternateOfficerPhoto.bind(null, slot)} />}
          </div>}
        </div>
      </section>
      {division && (
        <section className="admin-gallery" aria-label="Foto Pengurus">
          <div>
            <h4>Foto Pengurus</h4>
            <p className="admin-subtle">Geser atau perbesar gambar agar bagian penting masuk dalam bingkai persegi.</p>
          </div>
          {division.photos.length > 0 && (
            <ul className="admin-gallery-list">
              {division.photos.map(({ id, src, fullSrc, width, height }, index) => (
                <li key={id}>
                  <Image src={src} alt={`Foto kepengurusan ${index + 1}`} width={width ?? 240} height={height ?? 160} unoptimized />
                  <details className="admin-photo-edit">
                    <summary><Pencil size={15} aria-hidden="true" /> Atur crop atau ganti foto</summary>
                    <PortraitCrop key={src} source={src} fullSource={fullSrc ?? undefined} keepFull label={`Foto galeri ${index + 1}`} save={saveDepartmentPhoto.bind(null, slot, id)} />
                  </details>
                  <RemoveRecord label="Hapus foto galeri" action={deleteDepartmentPhoto.bind(null, slot, id)} />
                </li>
              ))}
            </ul>
          )}
          <details className="admin-gallery-add">
            <summary><Plus size={16} aria-hidden="true" /> Tambah foto ke galeri</summary>
            <PortraitCrop key={division.photos.length} keepFull label="Foto baru" save={saveDepartmentPhoto.bind(null, slot, null)} />
          </details>
        </section>
      )}
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return <section className="admin-group"><h3>{title}</h3><ul>{children}</ul></section>;
}

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeZone: "UTC" });
const activityPath = "/admin?tab=kegiatan";
function SelectField({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return <span className="admin-select">
    <select name={name} defaultValue={value}>{children}</select>
    <ChevronDown size={17} aria-hidden="true" />
  </span>;
}

async function ActivityEditor({ edit }: { edit: string }) {
  const row = edit === "baru" ? null : await requireDatabase().activity.findUnique({ where: { id: edit } });
  if (!row && edit !== "baru") {
    return <p className="admin-empty">Kegiatan ini sudah tidak tersedia. <Link className="admin-back" href={activityPath}>Kembali ke daftar</Link></p>;
  }
  return (
    <div className="admin-stage">
      <Link className="admin-back" href={activityPath}><ArrowLeft size={17} aria-hidden="true" /> Daftar kegiatan</Link>
      <h3>{row ? "Sunting kegiatan" : "Tambah kegiatan"}</h3>
      <ActivityForm save={saveActivity.bind(null, row?.id ?? null)}>
        <label>Judul<input name="title" defaultValue={row?.title} maxLength={140} required /></label>
        <div className="admin-form-columns">
          <label>Kategori<input name="category" defaultValue={row?.category} maxLength={100} required /></label>
          <label>Tanggal<input type="date" name="date" defaultValue={row?.date?.toISOString().slice(0, 10)} /></label>
        </div>
        <label>Ringkasan<textarea name="description" rows={3} defaultValue={row?.description} maxLength={3000} required /></label>
        <label>Isi liputan<textarea name="body" rows={10} defaultValue={row?.body ?? ""} maxLength={20000} />
          <span className="admin-subtle">Pisahkan paragraf dengan satu baris kosong.</span>
        </label>
        {row?.image && <Image className="admin-cover" src={row.image} width={360} height={180} alt={row.alt ?? ""} unoptimized />}
        <label>Foto kegiatan<input type="file" name="file" accept={acceptedPhotoTypes} /></label>
        <label>Deskripsi foto<input name="alt" defaultValue={row?.alt ?? ""} maxLength={200} /></label>
        <label>Tautan sumber<input type="url" name="url" defaultValue={row?.url ?? ""} maxLength={800} /></label>
        <label>Status
          <SelectField name="published" value={row?.published ? "1" : "0"}>
            <option value="0">Draf</option>
            <option value="1">Terbit</option>
          </SelectField>
        </label>
        <SubmitButton>Simpan kegiatan</SubmitButton>
      </ActivityForm>
      {row?.image && <RemoveRecord label="Hapus foto sampul" action={deleteActivityPhoto.bind(null, row.id)} />}
      {row && <RemoveRecord label="Hapus kegiatan" action={deleteActivity.bind(null, row.id)} />}
    </div>
  );
}

export async function Editors({ tab, edit }: { tab: Section; edit?: string }) {
  if (tab === "pengurus") {
    const { leadership, departments, period } = await getManagement();
    if (edit) {
      const division = departments.find(({ slug }) => slug === edit);
      const member = division?.head ?? leadership.find(({ role }) => role === edit);
      if (member) return <OfficerEditor slot={edit} member={member} division={division} />;
      return <p className="admin-empty">Pengurus tidak ditemukan. <Link className="admin-back" href={rosterPath}>Kembali ke daftar</Link></p>;
    }
    return (
      <>
        <form key={period} className="admin-form admin-period" action={saveLeadershipPeriod}>
          <label>Periode kepengurusan
            <input name="periodLabel" defaultValue={period} maxLength={110} required />
          </label>
          <SubmitButton className="admin-secondary">Simpan periode</SubmitButton>
        </form>
        <Group title="Badan Pengurus Inti">
          {leadership.map((member) => (
            <OfficerRow key={member.role} label={member.role} slot={member.role} member={member} />
          ))}
        </Group>
        <Group title="Badan Pengurus Harian">
          {departments.map((division) => division.head && (
            <OfficerRow key={division.slug} label={division.name} slot={division.slug} member={division.head} division={division} />
          ))}
        </Group>
      </>
    );
  }

  if (edit) return <ActivityEditor edit={edit} />;

  const activities = await requireDatabase().activity.findMany({
    select: { id: true, title: true, date: true, category: true, published: true },
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
  });
  return (
    <>
      <div className="admin-list-toolbar">
        <p className="admin-subtle">{activities.length} kegiatan</p>
        <Link className="action-button" href={`${activityPath}&edit=baru`}><Plus size={17} aria-hidden="true" /> Tambah kegiatan</Link>
      </div>
      {activities.length === 0 && <p className="admin-empty">Belum ada kegiatan.</p>}
      <ul className="admin-record-list">
        {activities.map((item) => (
          <li key={item.id}>
            <div className="admin-entry-name">
              <Link href={`${activityPath}&edit=${item.id}`}><strong>{item.title}</strong></Link>
              <small>{item.category}{item.date && ` · ${dateFormat.format(item.date)}`}</small>
            </div>
            <span className="admin-state" data-published={item.published}>{item.published ? "Terbit" : "Draf"}</span>
            <div className="admin-row-actions">
              {item.published && <Link className="admin-back" href={`/kegiatan/${item.id}`} aria-label={`Lihat ${item.title}`}>Lihat <ArrowUpRight size={15} aria-hidden="true" /></Link>}
              <Link className="admin-secondary" href={`${activityPath}&edit=${item.id}`} aria-label={`Sunting ${item.title}`}>Sunting</Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

