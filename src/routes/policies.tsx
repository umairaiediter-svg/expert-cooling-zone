import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/section";
import { ShieldCheck, Receipt, Lock, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Policies — Service Guarantee, Pricing & Privacy | Expert Cooling Zone" },
      { name: "description", content: "Service guarantee, transparent pricing, warranty terms and privacy policy for Expert Cooling Zone Lahore." },
      { property: "og:title", content: "Expert Cooling Zone — Policies" },
      { property: "og:description", content: "Service, pricing and privacy policies for our customers in Lahore." },
    ],
  }),
  component: Policies,
});

const policies = [
  { icon: ShieldCheck, title: "Service Guarantee", body: "Every repair is backed by a written service warranty. If the same fault reoccurs within the warranty period, we return and fix it at no extra cost — parts and labour included." },
  { icon: Receipt, title: "Transparent Pricing", body: "Diagnosis is always free. We share a fixed, itemised quote before starting work. No hidden charges, no surprise add-ons, no upsells. You approve the price, then we begin." },
  { icon: RefreshCw, title: "Cancellation & Rescheduling", body: "You can cancel or reschedule a booking any time before the technician arrives at no cost. Once diagnosis has started, only visit charges apply if you choose not to proceed." },
  { icon: Lock, title: "Privacy Policy", body: "We only collect the details you provide (name, phone, address, service needed) strictly to schedule and complete your job. We do not sell or share your data with third parties. WhatsApp and phone contact is used only for service coordination." },
];

function Policies() {
  return (
    <div>
      <section className="hero-bg">
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-24 text-center animate-fade-up">
          <div className="inline-flex rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">Policies</div>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--brand)]">Simple, transparent policies</h1>
          <p className="mt-4 text-lg text-[var(--muted-foreground)]">Everything you need to know about our service guarantee, pricing and privacy commitments.</p>
        </div>
      </section>
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {policies.map((p) => (
            <article key={p.title} className="card-lift rounded-2xl border bg-[var(--card)] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--cyan)]/15 text-[var(--cyan)]"><p.icon className="h-5 w-5" /></span>
              <h2 className="mt-4 text-lg font-bold text-[var(--brand)]">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">{p.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-[var(--muted-foreground)]">This page is maintained by Expert Cooling Zone. For any policy question, contact us at umairahmad731gb@gmail.com or 03117799680.</p>
      </Section>
    </div>
  );
}