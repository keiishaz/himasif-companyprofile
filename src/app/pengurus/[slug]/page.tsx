import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PublicDetail } from "@/components/PublicDetail";
import { PhotoViewer } from "@/components/PhotoViewer";
import { MemberPortrait } from "@/components/sections/MemberPortrait";
import { connection } from "next/server";
import { organization } from "@/data/himasif";
import { getManagement } from "@/lib/public-content";
import { siteUrl } from "../../site-url";

const photoSizes = "(max-width: 620px) 46vw, (max-width: 1020px) 31vw, 280px";

async function getDepartment({ params }: PageProps<"/pengurus/[slug]">) {
  const { slug } = await params;
  await connection();
  const management = await getManagement();
  const department = management.departments.find((item) => item.slug === slug);
  if (!department) notFound();
  return { organization, period: management.period, department };
}

export async function generateMetadata(props: PageProps<"/pengurus/[slug]">): Promise<Metadata> {
  const { department } = await getDepartment(props);
  return {
    title: `${department.name} — HIMASIF`,
    description: department.description ?? `Kenali pengurus ${department.name} HIMASIF Universitas Bengkulu.`,
    ...(siteUrl && { alternates: { canonical: `/pengurus/${department.slug}` } }),
  };
}

export default async function DepartmentPage(props: PageProps<"/pengurus/[slug]">) {
  const { organization, period, department } = await getDepartment(props);
  const { name, abbreviation, head, description, photos } = department;
  const headPhotos = head?.photo ? [
    { src: head.fullPhoto ?? head.photo, alt: `Foto ${head.name}` },
    ...(head.alternatePhoto ? [{ src: head.fullAlternatePhoto ?? head.alternatePhoto, alt: `Foto kedua ${head.name}` }] : []),
  ] : [];

  return (
    <PublicDetail section="pengurus" profile={organization}>
      <header className="detail-heading department-intro">
        <h1>{name}</h1>
        {description && <p className="detail-lead">{description}</p>}
      </header>
      {head && (
        <section className="department-head" aria-labelledby="department-head-name">
          <div className="department-head-photo">
            {headPhotos.length ? <PhotoViewer title={head.name} photos={headPhotos}>
              <MemberPortrait {...head} alternatePhoto={undefined} sizes={photoSizes} />
            </PhotoViewer> : <MemberPortrait {...head} sizes={photoSizes} />}
          </div>
          <div className="department-head-caption">
            <h2 id="department-head-name">{head.name}</h2>
            <p className="department-head-role">Kepala Divisi {abbreviation ?? name}</p>
          </div>
        </section>
      )}
      <section className="department-roster" aria-labelledby="roster-title">
        <div className="section-heading">
          <h2 id="roster-title">Foto Pengurus</h2>
          {period && <p className="roster-period">Periode Kepengurusan <strong>{period}</strong></p>}
        </div>
        {photos.length > 0 ? (
          <ul className="department-gallery">
            {photos.map(({ id, src, fullSrc }, index) => (
              <li key={id}>
                <PhotoViewer title={`Pengurus ${abbreviation ?? name}`} photos={[{ src: fullSrc ?? src, alt: `Foto pengurus ${name} ${index + 1}` }]}>
                  <Image src={src} alt="" fill sizes={photoSizes} unoptimized={src.startsWith("/media/")} />
                </PhotoViewer>
              </li>
            ))}
          </ul>
        ) : (
          <p className="department-gallery-empty">Belum ada foto kepengurusan divisi.</p>
        )}
      </section>
    </PublicDetail>
  );
}
