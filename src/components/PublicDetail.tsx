import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { organization } from "@/data/himasif";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const backLabels = {
  tentang: "Kembali ke Beranda",
  pengurus: "Kembali ke Pengurus",
  kegiatan: "Kembali ke Kegiatan",
};

export function PublicDetail({ section, profile, children }: {
  section: keyof typeof backLabels;
  profile: typeof organization;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten</a>
      <Navbar detailSection={section} />
      <main id="konten" className="shell public-detail" tabIndex={-1}>
        <Link className="detail-back" href={`/#${section}`}>
          <ArrowLeft size={17} aria-hidden="true" />
          {backLabels[section]}
        </Link>
        {children}
      </main>
      <Footer profile={profile} />
    </>
  );
}
