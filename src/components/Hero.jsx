import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Linkedin, MapPin } from "lucide-react";
import { profile, stats, certifications } from "../data/content.js";
import photo from "../assets/newman.webp";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  });
  const featured = certifications.filter((c) => c.featured);

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-[1fr_340px] md:gap-16 lg:grid-cols-[1fr_380px]">
        <div>
          <motion.p {...fade(0)} className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wider text-accent uppercase">
            <span>{profile.title}</span>
            <span className="hidden text-line sm:inline" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <MapPin className="h-3.5 w-3.5" /> {profile.location}
            </span>
          </motion.p>

          <motion.h1 {...fade(0.08)} className="font-display text-[3.4rem] leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Newman <em className="text-accent">Fernando</em>
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-8 max-w-xl text-xl leading-snug sm:text-2xl">
            {profile.headline}
          </motion.p>

          <motion.p {...fade(0.22)} className="mt-5 max-w-xl leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              Get in touch <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href="#work" className="inline-flex items-center px-3 py-3 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
              See selected work
            </a>
          </motion.div>
        </div>

        <motion.figure {...fade(0.18)} className="relative mx-auto w-full max-w-[340px] md:max-w-none">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-[0_30px_60px_-30px_rgba(17,24,39,0.35)]">
            <img
              src={photo}
              alt={`Portrait of ${profile.name}`}
              width="720"
              height="900"
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
          </div>
          <figcaption className="absolute -bottom-5 left-4 right-4 rounded-xl border border-line bg-surface/95 px-4 py-3 backdrop-blur">
            <p className="font-mono text-[10px] tracking-wider text-muted uppercase">Currently</p>
            <p className="mt-0.5 text-sm font-medium">Mobility Lead / Solution Architect · Hamad Medical Corporation</p>
          </figcaption>
        </motion.figure>
      </div>

      {/* Certification strip */}
      <div className="relative mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <ul className="flex flex-wrap gap-2">
          {featured.map((c) => (
            <li key={c.name} className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-muted">
              {c.name.replace(" — ", " · ")}
            </li>
          ))}
        </ul>
      </div>

      {/* Stats */}
      <div className="relative mx-auto mt-12 max-w-6xl px-5 pb-20 sm:px-8">
        <dl className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-7 pr-6 ${i > 0 ? "md:border-l md:border-line md:pl-6" : ""} ${i % 2 === 1 ? "border-l border-line pl-6 md:pl-6" : ""}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-5xl leading-none">{s.value}</span>
                <span className="mt-3 block text-sm leading-snug text-muted">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
