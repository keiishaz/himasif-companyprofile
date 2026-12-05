import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Logos } from "@/components/Logos";
import { getAdminSession } from "@/lib/admin-session";
import { login } from "./actions";
import { SubmitButton } from "../admin/SubmitButton";
import "../admin/admin.css";

export const metadata: Metadata = {
  title: "Masuk admin HIMASIF",
  robots: { index: false, follow: false },
};

const messages = {
  gagal: "Email atau kata sandi tidak cocok.",
  tunggu: "Percobaan masuk terlalu banyak. Tunggu hingga 10 menit.",
  setup: "Database belum dikonfigurasi. Hubungi pengelola situs.",
};

export default async function Login({ searchParams }: PageProps<"/login">) {
  if (await getAdminSession()) redirect("/admin");
  const { status } = await searchParams;
  const message = typeof status === "string" && Object.hasOwn(messages, status) ? messages[status as keyof typeof messages] : null;

  return (
    <main className="admin-login">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <Logos decorative />
          <div><strong>HIMASIF</strong><span>Universitas Bengkulu</span></div>
        </div>
        <h1>Masuk ke dashboard</h1>
        <p>Kelola pengurus dan kegiatan HIMASIF.</p>
        {message && <p className="admin-notice admin-error" role="alert">{message}</p>}
        <form className="admin-form" action={login}>
          <label>Email<input name="email" type="email" autoComplete="username" maxLength={254} required /></label>
          <label>Kata sandi<input name="password" type="password" autoComplete="current-password" maxLength={128} required /></label>
          <SubmitButton busy="Memeriksa…">Masuk</SubmitButton>
        </form>
        <Link className="admin-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> Kembali ke situs</Link>
      </div>
    </main>
  );
}
