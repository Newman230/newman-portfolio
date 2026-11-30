import { about } from "../data/content.js";
import { Reveal, Section } from "./ui.jsx";

export default function About() {
  return (
    <Section id="about" index="01" label="About" title="Architecture that survives contact with delivery.">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
        {about.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <p className={i === 0 ? "text-ink" : ""}>{p}</p>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-16 mb-6 font-mono text-xs tracking-wider text-muted uppercase">How I work</h3>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {about.principles.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05} className="bg-surface p-6">
            <p className="font-mono text-xs text-accent">0{i + 1}</p>
            <h4 className="mt-3 text-lg font-medium">{p.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
