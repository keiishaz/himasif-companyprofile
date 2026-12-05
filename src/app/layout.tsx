import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { organization } from "@/data/himasif";
import { siteUrl } from "./site-url";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
});

const title = "HIMASIF Universitas Bengkulu";
const description = "Kenali HIMASIF Universitas Bengkulu, mulai dari profil, kepengurusan, dan kegiatan hingga aplikasi SIMAKSIF dan kanal komunikasi.";

export const metadata: Metadata = {
  title,
  description,
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  openGraph: {
    title,
    description,
    siteName: organization.shortName,
    locale: "id_ID",
    type: "website",
    ...(siteUrl && {
      url: "/",
      images: [{ url: "/images/himasif-og.jpg", width: 1200, height: 630, alt: title }],
    }),
  },
};

export const viewport: Viewport = { themeColor: "#081e36" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
