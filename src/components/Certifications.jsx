import { BadgeCheck, GraduationCap } from "lucide-react";
import { certifications, education } from "../data/content.js";
import { Reveal, Section } from "./ui.jsx";

export default function Certifications() {
  const featured = certifications.filter((c) => c.featured);
  const others = certifications.filter((c) => !c.featured);

  return (
    <Section id="certifications" index="05" label="Credentials" title="Certified in architecture, cloud and AI.">
      <div className="grid gap-4 sm:grid-cols-2">
        {featured.map((c, i) => (
          <Reveal key={c.name} delay={(i % 2) * 0.05}>
            <div className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-6">
              <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="font-medium leading-snug">{c.name}</h3>
                <p className="mt-1.5 font-mono text-xs text-muted">
                  {c.issuer} · {c.year}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {others.map((c) => (
          <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
            <span>
              {c.name}
              {c.note && <span className="ml-2 font-mono text-xs text-accent">{c.note}</span>}
            </span>
            <span className="font-mono text-xs text-muted">
              {c.issuer} · {c.year}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex gap-4">
        <GraduationCap className="mt-0.5 h-6 w-6 shrink-0 text-muted" aria-hidden="true" />
        <div>
          <h3 className="font-medium">{education.degree}</h3>
          <p className="mt-1 text-sm text-muted">
            {education.school} · {education.period}
          </p>
        </div>
      </div>
    </Section>
  );
}
