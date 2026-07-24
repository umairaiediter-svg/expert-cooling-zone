import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { z } from "zod";
import { Section } from "@/components/site/section";
import { CallButton, WhatsAppButton } from "@/components/site/cta";
import { BUSINESS, waLink } from "@/components/site/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Expert Cooling Zone — Book a Technician in Lahore" },
      { name: "description", content: "Call 03117799680, WhatsApp or send us a message. 24/7 doorstep AC, fridge and appliance repair across Lahore." },
      { property: "og:title", content: "Contact Expert Cooling Zone" },
      { property: "og:description", content: "Book a certified technician in Lahore — call, WhatsApp or message." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  service: z.string().min(1, "Pick a service"),
  message: z.string().trim().min(5, "Add a short message").max(1000),
});

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", phone: "", service: "AC Repair", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = schema.safeParse(form);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    const msg = `Hi Expert Cooling Zone,%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0AMessage: ${form.message}`;
    window.open(waLink(decodeURIComponent(msg)), "_blank", "noopener");
    setSent(true);
  };

  return (
    <div>
      <section className="hero-bg">
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-24 text-center animate-fade-up">
          <div className="inline-flex rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">Contact</div>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--brand)]">Get a technician on the way</h1>
          <p className="mt-4 text-lg text-[var(--muted-foreground)]">Available 24/7 across Lahore. Call, WhatsApp or send us a message and we'll respond within minutes.</p>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <a href={`tel:${BUSINESS.phoneTel}`} className="card-lift block rounded-2xl border bg-[var(--card)] p-5">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--cyan)]/15 text-[var(--cyan)]"><Phone className="h-5 w-5" /></span>
                <div><div className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">Call directly</div><div className="text-lg font-bold text-[var(--brand)]">{BUSINESS.phone}</div></div>
              </div>
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="card-lift block rounded-2xl border bg-[var(--card)] p-5">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--amber)]/15 text-[var(--amber)]"><Mail className="h-5 w-5" /></span>
                <div><div className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">Email</div><div className="text-lg font-bold text-[var(--brand)] break-all">{BUSINESS.email}</div></div>
              </div>
            </a>
            <div className="rounded-2xl border bg-[var(--card)] p-5">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--cyan)]/15 text-[var(--cyan)]"><MapPin className="h-5 w-5" /></span>
                <div>
                  <div className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">Office</div>
                  <div className="text-sm font-semibold text-[var(--brand)]">{BUSINESS.address}</div>
                  <div className="mt-1 text-xs text-[var(--muted-foreground)]">Serving {BUSINESS.areas.join(", ")} and all Lahore.</div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border bg-[var(--card)] p-5">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--amber)]/15 text-[var(--amber)]"><Clock className="h-5 w-5" /></span>
                <div><div className="text-xs font-semibold uppercase text-[var(--muted-foreground)]">Hours</div><div className="text-sm font-bold text-[var(--brand)]">Open 24 hours — 7 days a week</div></div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border shadow-sm">
              <iframe
                title="Expert Cooling Zone map"
                src="https://www.google.com/maps?q=Barki+Road,+Lahore,+Pakistan&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form onSubmit={submit} className="rounded-3xl border bg-[var(--card)] p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-[var(--brand)]">Send us a message</h2>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">Fill in the form and we'll open a pre-filled WhatsApp chat with our dispatch team.</p>
            <div className="mt-5 grid gap-4">
              <Field label="Full Name" error={errors.name}>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={80} className="input" placeholder="Your name" />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} className="input" placeholder="03xx xxxxxxx" />
              </Field>
              <Field label="Service Needed" error={errors.service}>
                <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="input">
                  {["AC Repair", "Fridge Repair", "Washing Machine", "Electrician", "Buy & Sell", "Other"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Message" error={errors.message}>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} rows={4} className="input" placeholder="Briefly describe the issue and your area in Lahore." />
              </Field>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--cyan)] px-6 py-3 text-sm font-bold text-[var(--cyan-foreground)] shadow hover:brightness-110">
                <Send className="h-4 w-4" /> Send via WhatsApp
              </button>
              {sent && <p className="text-sm text-[var(--cyan)]">Opening WhatsApp… if nothing happened, tap the button again.</p>}
              <div className="flex flex-wrap gap-2 pt-2">
                <CallButton size="sm" />
                <WhatsAppButton size="sm" variant="outline" />
              </div>
            </div>
            <style>{`.input { width:100%; border:1px solid var(--input); background:var(--background); border-radius:12px; padding:.65rem .8rem; font-size:.9rem; outline:none; transition:border-color .2s, box-shadow .2s; } .input:focus{border-color:var(--cyan); box-shadow:0 0 0 4px oklch(0.62 0.16 232 / .15)}`}</style>
          </form>
        </div>
      </Section>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[var(--brand)]">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}