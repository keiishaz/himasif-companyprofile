import { MapPin } from "lucide-react";
import Link from "next/link";
import { navigation, organization as defaults } from "@/data/himasif";
import { Logos } from "./Logos";

export function Footer({ profile: organization = defaults, home = false }: { profile?: typeof defaults; home?: boolean }) {
  const SectionLink = home ? "a" : Link;
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-identity">
            <Logos />
            <p><strong>{organization.name}</strong><br />{organization.program}<br />{organization.faculty}, {organization.university}</p>
            <p className="footer-address"><MapPin size={16} aria-hidden="true" /> {organization.location}</p>
          </div>
          <nav aria-label="Navigasi footer">
            <h2>Jelajahi</h2>
            {navigation.slice(1, 5).map(({ id, label }) => <SectionLink href={`/#${id}`} key={id}>{label}</SectionLink>)}
          </nav>
          <nav aria-label="Tautan terkait">
            <h2>Tautan terkait</h2>
            <a href={organization.programUrl}>Sistem Informasi UNIB</a>
            <a href={organization.universityUrl}>Universitas Bengkulu</a>
            <SectionLink href="/#aplikasi">Aplikasi HIMASIF</SectionLink>
            <SectionLink href="/#hubungi">Hubungi Kami</SectionLink>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} HIMASIF Universitas Bengkulu</p>
          <p>Dikembangkan oleh <a className="footer-credit" href="https://www.linkedin.com/in/keiishaz/">Keisha Azzahra A</a> · Divisi Kesekretariatan 2025/2026</p>
          <a href="#konten">Kembali ke atas</a>
        </div>
      </div>
    </footer>
  );
}
