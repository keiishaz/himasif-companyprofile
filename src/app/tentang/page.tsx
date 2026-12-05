import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PublicDetail } from "@/components/PublicDetail";
import { organization } from "@/data/himasif";
import { siteUrl } from "../site-url";

export const metadata: Metadata = {
  title: "Sejarah HIMASIF",
  description: "Kenali sejarah dan peran Himpunan Mahasiswa Sistem Informasi Universitas Bengkulu.",
  ...(siteUrl && { alternates: { canonical: "/tentang" } }),
};

export default function TentangPage() {
  const founded = new Date(organization.foundedOn);
  const foundingDate = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(founded);

  return (
    <PublicDetail section="tentang" profile={organization}>
      <header className="detail-heading">
        <p className="section-label">Tentang HIMASIF</p>
        <h1>Sejarah HIMASIF</h1>
      </header>
      <div className="detail-profile-grid">
        <article className="detail-copy">
          <p className="detail-lead">{organization.description}</p>
          {organization.history.split(/\n+/).map((paragraph, index) => paragraph.trim() && <p key={index}>{paragraph}</p>)}
          <a className="text-button" href={organization.programUrl}>
            Program Studi Sistem Informasi <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </article>
        <aside className="detail-facts" aria-label="Identitas HIMASIF">
          <Image src="/images/logo/himasif.webp" width={88} height={76} alt="" unoptimized />
          <dl>
            <div><dt>Diresmikan</dt><dd><time dateTime={organization.foundedOn}>{foundingDate}</time></dd></div>
            <div><dt>Program studi</dt><dd>Sistem Informasi</dd></div>
            <div><dt>Fakultas</dt><dd>{organization.faculty}</dd></div>
            <div><dt>Perguruan tinggi</dt><dd>{organization.university}</dd></div>
          </dl>
        </aside>
      </div>
    </PublicDetail>
  );
}
