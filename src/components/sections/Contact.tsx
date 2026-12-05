import { ArrowUpRight, Camera, CirclePlay, Mail, Music2, Radio } from "lucide-react";
import { contacts } from "@/data/himasif";

const contactIcons = { instagram: Camera, youtube: CirclePlay, tiktok: Music2, email: Mail };

export function Contact({ channels = contacts }: { channels?: typeof contacts }) {
  const fallback = channels.find(({ kind, url }) => kind === "instagram" && url)
    ?? channels.find(({ url }) => url);

  return (
    <section className="section contact" id="hubungi" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="shell contact-grid">
        <div className="contact-intro">
          <Radio className="contact-signal" size={36} aria-hidden="true" />
          <h2 id="contact-title">Mari terhubung</h2>
          <p>Ikuti kabar HIMASIF atau hubungi kami untuk berdiskusi dan menjalin kerja sama.</p>
        </div>
        <ul className="contact-list">
          {channels.map(({ kind, name, description, url }) => {
            const Icon = contactIcons[kind];
            const href = url ?? fallback?.url;
            const content = (
              <>
                <span className="contact-icon"><Icon aria-hidden="true" size={21} /></span>
                <span className="contact-copy">
                  <strong>{name}</strong>
                  <span>{!url && fallback ? `Tanya lewat ${fallback.name}` : description}</span>
                </span>
                {href && <ArrowUpRight aria-hidden="true" size={18} />}
              </>
            );
            return (
              <li key={kind}>
                {href ? <a className="contact-link" href={href}>{content}</a> : <div className="contact-link">{content}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
