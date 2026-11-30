import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/content.js";
import mark from "../assets/nf-mark.png";
import markLight from "../assets/nf-mark-light.png";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Certifications", "#certifications"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-paper/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
          <picture>
            <source srcSet={markLight} media="(prefers-color-scheme: dark)" />
            <img src={mark} alt="" className="h-5 w-auto" />
          </picture>
          <span className="text-sm font-medium tracking-tight">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-sm text-muted transition-colors hover:text-ink">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              Get in touch
            </a>
          </li>
        </ul>

        <button
          className="md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 pb-5 md:hidden">
          {[...links, ["Contact", "#contact"]].map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-3 text-base">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
