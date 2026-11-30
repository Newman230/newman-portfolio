import { ArrowUpRight } from "lucide-react";
import { work } from "../data/content.js";
import { Reveal, Section, Tag } from "./ui.jsx";

export default function Work() {
  return (
    <Section id="work" index="03" label="Selected work" title="Systems I've architected and shipped.">
      <div className="grid gap-5 lg:grid-cols-2">
        {work.map((w, i) => (
          <Reveal key={w.name} delay={(i % 2) * 0.06} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-muted">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] tracking-wider text-muted uppercase">{w.domain}</p>
                {w.status && (
                  <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10px] text-accent">
                    {w.status}
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-3xl leading-tight">{w.name}</h3>
              <p className="mt-1 text-sm text-muted">{w.org}</p>

              <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-accent uppercase">Challenge</dt>
                  <dd className="mt-1 text-muted">{w.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-accent uppercase">My role</dt>
                  <dd className="mt-1">{w.contribution}</dd>
                </div>
              </dl>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
                <div className="flex flex-wrap gap-1.5">
                  {w.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                {w.link && (
                  <a
                    href={w.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                  >
                    GitHub <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
