import { Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { CallButton, WhatsAppButton } from "./cta";
import { Section } from "./section";
import { FAQ } from "./faq";

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  bullets: string[];
  sections: { heading: string; body: string; points?: string[] }[];
  faqs: { q: string; a: string }[];
};

export function ServicePage({ eyebrow, title, subtitle, image, bullets, sections, faqs }: Props) {
  return (
    <div>
      <section className="hero-bg">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-2">
          <div className="animate-fade-up">
            <div className="inline-flex rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">{eyebrow}</div>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--brand)]">{title}</h1>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">{subtitle}</p>
            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--cyan)]/15 text-[var(--cyan)]"><Check className="h-3.5 w-3.5" /></span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton size="lg" />
              <WhatsAppButton size="lg" variant="outline" />
            </div>
          </div>
          <div className="relative animate-fade-up">
            <div className="overflow-hidden rounded-3xl border shadow-xl">
              <img src={image} alt={title} width={1200} height={900} className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="What we fix" title="Complete diagnosis & repair">
        <div className="grid gap-6 md:grid-cols-2">
          {sections.map((s) => (
            <article key={s.heading} className="card-lift rounded-2xl border bg-[var(--card)] p-6">
              <h3 className="text-lg font-bold text-[var(--brand)]">{s.heading}</h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)] leading-relaxed">{s.body}</p>
              {s.points && (
                <ul className="mt-4 space-y-1.5 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2"><ArrowRight className="mt-0.5 h-4 w-4 text-[var(--cyan)]" />{p}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl bg-[var(--brand)] p-8 md:p-12 text-[var(--brand-foreground)] shadow-xl">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold">Need a technician within the next 30 minutes?</h3>
              <p className="mt-2 text-white/70">Same-day service across Lahore. Zero hidden charges. Pay only after the fix.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <CallButton size="lg" />
              <WhatsAppButton size="lg" />
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="FAQs" title="Common questions">
        <FAQ items={faqs} />
      </Section>

      <div className="mx-auto max-w-7xl px-4 pb-4 text-center">
        <Link to="/contact" className="text-sm font-semibold text-[var(--cyan)] hover:underline">Or send us a message →</Link>
      </div>
    </div>
  );
}