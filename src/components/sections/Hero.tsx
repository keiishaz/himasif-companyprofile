import Image from "next/image";
import { heroPhotos, organization } from "@/data/himasif";
import { Motto } from "./Motto";

export function Hero({
  photos = heroPhotos,
  motto = organization.motto,
}: {
  photos?: typeof heroPhotos;
  motto?: string;
}) {
  const tagline = motto.replace(/!+\s*$/, "");

  return (
    <section className="hero" id="beranda" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-contours" aria-hidden="true" />
      <div className="shell hero-inner">
        <figure className="hero-figure">
          <div className="hero-art">
            <div className="hero-panels">
              {photos.map(({ src, alt, label }, index) => (
                <div className="hero-panel" key={index}>
                  <div className="hero-photo">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      loading="eager"
                      fetchPriority={index === 1 ? "high" : undefined}
                      unoptimized={src.startsWith("/media/")}
                      sizes={index === 1
                        ? "(max-width: 620px) 36vw, (max-width: 1240px) 29vw, 340px"
                        : "(max-width: 620px) 28vw, (max-width: 1240px) 34vw, 422px"}
                    />
                  </div>
                  <span className="photo-label"><span>{label}</span></span>
                </div>
              ))}
            </div>
          </div>
        </figure>
        <div className="hero-copy">
          <h1 id="hero-title"><span className="hero-first-line">Himpunan Mahasiswa</span>{" "}<span>Sistem Informasi</span></h1>
          <Motto key={tagline} text={tagline} />
        </div>
      </div>
      <div className="hero-corner" aria-hidden="true" />
      <svg className="hero-wave" viewBox="0 0 1440 68" preserveAspectRatio="none" aria-hidden="true">
        <path className="hero-wave-trace" d="M684 38C920 60 1155 55 1440 14" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M0 51C220 29 376 28 586 43s511 36 854-13v38H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}
