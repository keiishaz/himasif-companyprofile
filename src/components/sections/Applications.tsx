import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { simaksif } from "@/data/himasif";

export function Applications({ application = simaksif }: { application?: typeof simaksif }) {
  return (
    <section className="section applications" id="aplikasi" aria-labelledby="applications-title" tabIndex={-1}>
      <div className="shell">
        <article className="app-showcase">
          <div className="app-content">
            <p className="section-label">Aplikasi HIMASIF</p>
            <h2 id="applications-title">{application.name}</h2>
            <p>{application.description}</p>
            <a className="action-button" href={application.url ?? "#hubungi"}>
              Kunjungi {application.name} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="app-visual">
            {application.screenshot ? (
              <Image className="app-screenshot" src={application.screenshot} width={780} height={500} alt={`Antarmuka ${application.name}`} unoptimized={application.screenshot.startsWith("/media/")} />
            ) : (
              <Image
                className="app-mockup"
                src="/images/aplikasi/simaksif-perspektif.webp"
                width={852}
                height={616}
                alt="Tampilan masuk SIMAKSIF pada ponsel"
                unoptimized
              />
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
