import { ReactNode } from "react";

export function Section({ id, eyebrow, title, subtitle, children, className = "" }: {
  id?: string; eyebrow?: string; title?: string; subtitle?: string; children: ReactNode; className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-7xl px-4 py-16 md:py-24 ${className}`}>
      {(eyebrow || title || subtitle) && (
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && <div className="mb-3 inline-flex rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">{eyebrow}</div>}
          {title && <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--brand)]">{title}</h2>}
          {subtitle && <p className="mt-3 text-[var(--muted-foreground)]">{subtitle}</p>}
        </div>
      )}
      <div className={eyebrow || title ? "mt-10 md:mt-14" : ""}>{children}</div>
    </section>
  );
}