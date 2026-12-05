import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { activities, type Activity } from "@/data/himasif";
import { ActivitySlider } from "./ActivitySlider";

export function Activities({ items = activities }: { items?: Activity[] }) {
  return (
    <section className="section activities" id="kegiatan" aria-labelledby="activities-title" tabIndex={-1}>
      <div className="shell">
        <div className="section-heading activity-heading">
          <h2 id="activities-title">Kegiatan HIMASIF</h2>
          <p>Kompetisi, pertemuan, dan kesempatan belajar di luar kelas.</p>
        </div>
        {items.length > 0 && (
          <ActivitySlider count={items.length}>
            {items.map(({ id, image, alt, category, title, description, date }) => (
              <article className="activity" key={id}>
                <div className={image ? "activity-image" : "activity-poster"} aria-hidden={image ? undefined : true}>
                  {image ? (
                    <Image src={image} alt={alt ?? ""} fill sizes="(max-width: 780px) 92vw, 660px" unoptimized={image.startsWith("/media/")} />
                  ) : <span>{title}</span>}
                </div>
                <div className="activity-copy">
                  <div className="activity-meta">
                    <span>{category}</span>
                    {date && <time dateTime={date}>{new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date))}</time>}
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link href={`/kegiatan/${id}`} className="text-button" prefetch={false}>
                    Baca liputannya <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </ActivitySlider>
        )}
      </div>
    </section>
  );
}
