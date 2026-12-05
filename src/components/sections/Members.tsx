import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { management } from "@/data/himasif";
import { MemberPortrait } from "./MemberPortrait";

const rosterPhotoSizes = "(max-width: 780px) 46vw, (max-width: 1280px) 31vw, 380px";

export function Members({ content = management }: { content?: typeof management }) {
  return (
    <section className="section members" id="pengurus" aria-labelledby="members-title" tabIndex={-1}>
      <div className="shell">
        <div className="section-heading roster-heading">
          <h2 id="members-title">Pengurus HIMASIF</h2>
          {content.period && <p className="roster-period">Periode Kepengurusan <strong>{content.period}</strong></p>}
        </div>
        {content.leadership.length > 0 && (
          <div className="member-group">
            <h3>Badan Pengurus Inti (BPI)</h3>
            <ul className="member-grid leadership">
              {content.leadership.map((member, index) => (
                <li className="member" key={`${member.name}-${index}`}>
                  <MemberPortrait {...member} sizes={rosterPhotoSizes} />
                  <div className="member-caption">
                    <p>{member.role}</p>
                    <h4>{member.name}</h4>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        {content.departments.length > 0 && (
          <div className="member-group">
            <h3>Badan Pengurus Harian (BPH)</h3>
            <ul className="member-grid departments">
              {content.departments.map(({ slug, name, abbreviation, head, photos }) => (
                <li className="department-card" key={slug}>
                  <div className="department-cover">
                    <MemberPortrait
                      {...(head ?? { name, role: "", photo: photos[0]?.src })}
                      sizes={rosterPhotoSizes}
                    />
                  </div>
                  <Link className="department-link" href={`/pengurus/${slug}`} prefetch={false}>
                    <div>
                      {head && <p className="department-card-role">Kepala Divisi</p>}
                      <h4>{head?.name ?? abbreviation ?? name}</h4>
                      {head && <p className="department-card-division">{abbreviation ?? name}</p>}
                    </div>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
