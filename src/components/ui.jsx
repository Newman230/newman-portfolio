import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, index, label, title, children, className = "" }) {
  return (
    <section id={id} className={`border-t border-line ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-10 md:grid-cols-[200px_1fr] md:gap-16">
          <div>
            <p className="font-mono text-xs tracking-wider text-accent uppercase">
              {index} / {label}
            </p>
          </div>
          <div>
            {title && (
              <Reveal>
                <h2 className="mb-12 max-w-2xl font-display text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
              </Reveal>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Tag({ children }) {
  return (
    <span className="inline-block rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}
