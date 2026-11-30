import { skills } from "../data/content.js";
import { Reveal, Section } from "./ui.jsx";

export default function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="From target architecture to the pull request.">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 0.05}>
            <h3 className="border-b border-line pb-3 text-sm font-medium">{s.group}</h3>
            <ul className="mt-4 space-y-2">
              {s.items.map((item) => (
                <li key={item} className="text-[15px] text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
