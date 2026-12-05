import Image from "next/image";
import { logos } from "@/data/himasif";

export function Logos({ decorative = false }: { decorative?: boolean }) {
  return (
    <span className="logos">
      {logos.map(({ src, alt, className }) => (
        <Image
          key={src}
          src={src}
          alt={decorative ? "" : alt}
          className={className}
          width={48}
          height={48}
          unoptimized
        />
      ))}
    </span>
  );
}
