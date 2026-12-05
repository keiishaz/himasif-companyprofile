import { Terminal } from "lucide-react";
import type { ReactNode } from "react";
import { direction } from "@/data/himasif";

function CodePanel({ title, children }: { title: "Visi" | "Misi"; children: ReactNode }) {
  return (
    <article className="direction-panel">
      <div className="direction-tab" aria-hidden="true">
        <Terminal size={16} />
        <span>{title.toLowerCase()}.ts</span>
      </div>
      <div className="direction-code">
        <h3><span aria-hidden="true">const </span>{title}<span aria-hidden="true"> =</span></h3>
        {children}
      </div>
    </article>
  );
}

export function VisionMission({ content = direction }: { content?: typeof direction }) {
  return (
    <section className="section direction" id="visi-misi" aria-labelledby="direction-title" tabIndex={-1}>
      <div className="shell">
        <div className="section-heading direction-heading">
          <h2 id="direction-title">Visi dan Misi</h2>
          <p>Arah HIMASIF dalam mengembangkan potensi anggota, menampung aspirasi, dan berkarya bersama.</p>
        </div>
        <div className="direction-grid">
          <CodePanel title="Visi"><p>{content.vision}</p></CodePanel>
          <CodePanel title="Misi">
            <ol>{content.mission.map((mission, index) => <li key={index}>{mission}</li>)}</ol>
          </CodePanel>
        </div>
      </div>
    </section>
  );
}
