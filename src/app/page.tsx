import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Activities } from "@/components/sections/Activities";
import { Applications } from "@/components/sections/Applications";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Members } from "@/components/sections/Members";
import { VisionMission } from "@/components/sections/VisionMission";
import { getPublicContent } from "@/lib/public-content";
import { siteUrl } from "./site-url";

export default async function Home() {
  const content = await getPublicContent();
  const { organization, contacts, heroPhotos, direction, management, activities, simaksif, statistics } = content;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organization.name,
    alternateName: organization.shortName,
    url: siteUrl,
    description: organization.description,
    foundingDate: organization.foundedOn,
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: organization.university,
      url: organization.universityUrl,
    },
    sameAs: contacts.flatMap(({ url, kind }) => url && kind !== "email" ? [url] : []),
    ...(siteUrl && { logo: new URL("/images/logo/himasif.webp", siteUrl).href }),
  };

  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten</a>
      <Navbar />
      <main id="konten" tabIndex={-1}>
        <Hero photos={heroPhotos} motto={organization.motto} />
        <About profile={organization} numbers={statistics} />
        <VisionMission content={direction} />
        <Members content={management} />
        <Activities items={activities} />
        <Applications application={simaksif} />
        <Contact channels={contacts} />
      </main>
      <Footer profile={organization} home />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
