import { experience } from "../data/content.js";
import { Reveal, Section, Tag } from "./ui.jsx";

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Eight years across banking and healthcare.">
      <ol className="relative border-l border-line">
        {experience.map((job, i) => (
          <li key={job.company} className="relative pb-14 pl-8 last:pb-0">
            <span
              className={`absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full ${
                job.current ? "bg-accent ring-4 ring-accent-soft" : "border border-muted bg-paper"
              }`}
              aria-hidden="true"
            />
            <Reveal delay={i * 0.03}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="font-mono text-xs text-muted">
                  {job.period} · {job.location}
                </p>
                {job.current && (
                  <span className="font-mono text-[10px] tracking-wider text-accent uppercase">Current</span>
                )}
              </div>
              <h3 className="mt-2 text-xl font-medium leading-snug sm:text-2xl">{job.role}</h3>
              <p className="mt-1 text-muted">
                <span className="text-ink">{job.company}</span>
                {job.via && <span> · {job.via}</span>}
              </p>
              {job.summary && <p className="mt-4 max-w-2xl leading-relaxed">{job.summary}</p>}
              <ul className="mt-4 max-w-2xl space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt} className="relative pl-5 text-[15px] leading-relaxed text-muted">
                    <span className="absolute top-[0.7em] left-0 h-px w-2.5 bg-accent" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              {job.tags && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
