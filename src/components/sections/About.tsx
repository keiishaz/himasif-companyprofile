import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { organization, Statistic } from "@/data/himasif";
import { Statistics } from "./Statistics";

export function About({ profile, numbers }: {
  profile: typeof organization;
  numbers: Statistic[];
}) {
  return (
    <section className="section about" id="tentang" aria-labelledby="about-title" tabIndex={-1}>
      <div className="shell about-grid">
        <div className="about-image">
          <Image src="/images/kegiatan/foto-bersama-himasif.webp" alt="Foto bersama anggota HIMASIF di Fakultas Teknik" fill sizes="(max-width: 900px) 92vw, 590px" />
          <div className="about-image-caption"><span>Sistem Informasi</span><span>Universitas Bengkulu</span></div>
        </div>
        <div className="about-content">
          <p className="section-label">Tentang HIMASIF</p>
          <h2 id="about-title">Ruang tumbuh mahasiswa</h2>
          <p>{profile.description}</p>
          <Link className="text-button" href="/tentang">Kenali HIMASIF <ArrowRight size={17} aria-hidden="true" /></Link>
          <Statistics items={numbers} />
        </div>
      </div>
    </section>
  );
}
