import { createFileRoute } from "@tanstack/react-router";
import { Award, Users, Target, HeartHandshake } from "lucide-react";
import { Section } from "@/components/site/section";
import { CallButton, WhatsAppButton } from "@/components/site/cta";
import { Counter } from "@/components/site/counter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Expert Cooling Zone — Trusted HVAC Team in Lahore" },
      { name: "description", content: "FBR-registered HVAC and appliance repair team in Lahore with 6+ years of service, 300+ repairs completed and city-wide 24/7 coverage." },
      { property: "og:title", content: "About Expert Cooling Zone" },
      { property: "og:description", content: "Certified technicians, transparent pricing, and rapid response across Lahore." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="hero-bg">
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-24 text-center animate-fade-up">
          <div className="inline-flex rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">About Us</div>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--brand)]">Lahore's trusted repair partner since day one</h1>
          <p className="mt-4 text-lg text-[var(--muted-foreground)]">Expert Cooling Zone is a locally-owned, FBR-registered HVAC and home appliance repair company based on Barki Road, Bao Wala. We keep Lahore's homes cool, safe and running — round the clock.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CallButton size="lg" />
            <WhatsAppButton size="lg" variant="outline" />
          </div>
        </div>
      </section>

      <Section eyebrow="What drives us" title="Mission, vision and values">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, title: "Our Mission", desc: "Deliver honest, same-day repair and maintenance that keeps Lahore's households running without stress." },
            { icon: Award, title: "Our Vision", desc: "Become Lahore's most trusted single-call solution for HVAC, appliances and home electrical work." },
            { icon: HeartHandshake, title: "Our Values", desc: "Transparent pricing, genuine parts, respect for your home and a written warranty on every job." },
          ].map((v) => (
            <div key={v.title} className="card-lift rounded-2xl border bg-[var(--card)] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--amber)]/15 text-[var(--amber)]"><v.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold text-[var(--brand)]">{v.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl border bg-[var(--brand)] text-[var(--brand-foreground)] p-8 md:p-12 shadow-xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <Stat to={6} suffix="+" label="Years of Experience" />
            <Stat to={300} suffix="+" label="Repairs Completed" />
            <Stat to={8} suffix=" min" label="Avg Response Time" />
            <Stat to={98.7} suffix="%" label="Satisfaction Rate" />
          </div>
        </div>
      </section>

      <Section eyebrow="The team" title="Certified. Insured. Local.">
        <div className="mx-auto max-w-3xl text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--cyan)]/15 text-[var(--cyan)] mx-auto"><Users className="h-6 w-6" /></span>
          <p className="mt-4 text-[var(--muted-foreground)]">Our technicians average 6+ years of hands-on experience across every major brand of AC, refrigerator, washing machine and residential wiring. We are FBR registered and fully insured for every job we take on in Lahore.</p>
        </div>
      </Section>
    </div>
  );
}

function Stat({ to, suffix, label }: { to: number; suffix: string; label: string }) {
  return (
    <div>
      <div className="text-4xl md:text-5xl font-extrabold text-[var(--cyan)]"><Counter to={to} suffix={suffix} /></div>
      <div className="mt-2 text-sm text-white/70">{label}</div>
    </div>
  );
}