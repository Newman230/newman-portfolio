import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/content.js";
import { Reveal } from "./ui.jsx";

export default function Contact() {
  const year = new Date().getFullYear();
  const secondary = [
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, external: true },
    { label: "GitHub", href: profile.github, icon: Github, external: true },
    { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
  ];

  return (
    <footer id="contact" className="bg-band text-band-ink">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <Reveal>
          <p className="font-mono text-xs tracking-wider uppercase opacity-60">06 / Contact</p>
          <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.02] sm:text-7xl">
            Have a platform to design, modernise or make <em className="whitespace-nowrap">AI-ready?</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg opacity-70">{profile.availability}.</p>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-band-ink px-6 py-3.5 text-sm font-medium text-band transition-opacity hover:opacity-85"
          >
            <Mail className="h-4 w-4" /> {profile.email}
          </a>
          {secondary.map(({ label, href, icon: IconCmp, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-2 rounded-full border border-band-ink/25 px-5 py-3.5 text-sm transition-colors hover:border-band-ink"
            >
              <IconCmp className="h-4 w-4" /> {label}
            </a>
          ))}
        </div>

        <div className="mt-24 flex flex-wrap justify-between gap-4 border-t border-band-ink/15 pt-8 text-sm opacity-60">
          <p>
            © {year} {profile.name}
          </p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
