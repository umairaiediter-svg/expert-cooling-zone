import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Star, Clock, ShieldCheck, Wrench, Zap, Snowflake, Refrigerator, WashingMachine, Plug, Store, ArrowRight, Phone } from "lucide-react";
import heroImg from "@/assets/hero-ac.jpg";
import fridgeImg from "@/assets/fridge.jpg";
import washingImg from "@/assets/washing.jpg";
import electricianImg from "@/assets/electrician.jpg";
import appliancesImg from "@/assets/appliances.jpg";
import { CallButton, WhatsAppButton } from "@/components/site/cta";
import { Section } from "@/components/site/section";
import { Counter } from "@/components/site/counter";
import { FAQ } from "@/components/site/faq";
import { BUSINESS } from "@/components/site/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Expert Cooling Zone — 24/7 AC, Fridge & Appliance Repair Lahore" },
      { name: "description", content: "Same-day AC repair, gas refilling, fridge, washing machine and electrician services across Lahore. Call 03117799680." },
      { property: "og:title", content: "Expert Cooling Zone — 24/7 AC, Fridge & Appliance Repair Lahore" },
      { property: "og:description", content: "Fast 24/7 same-day repair, gas refilling and maintenance at your doorstep in Lahore." },
    ],
  }),
  component: Home,
});

const services = [
  { to: "/services/ac-repair", icon: Snowflake, title: "AC Repair & Maintenance", desc: "Split, inverter and window ACs — cooling, gas, PCB and installation.", img: heroImg },
  { to: "/services/fridge-repair", icon: Refrigerator, title: "Fridge & Refrigerator Repair", desc: "Compressor, gas refill, thermostat and cooling failure diagnostics.", img: fridgeImg },
  { to: "/services/washing-machine", icon: WashingMachine, title: "Washing Machine Repair", desc: "Automatic, semi-automatic, front & top load drum, motor & drainage.", img: washingImg },
  { to: "/services/electrician", icon: Plug, title: "Professional Electrician", desc: "Wiring, breakers, switchboards and short-circuit fault repair.", img: electricianImg },
  { to: "/services/buy-sell", icon: Store, title: "Buy & Sell Appliances", desc: "Fair-price doorstep inspection for used ACs, fridges and appliances.", img: appliancesImg },
];

const stats = [
  { to: 6, suffix: "+", label: "Years of Experience" },
  { to: 300, suffix: "+", label: "Repairs Completed" },
  { to: 8, suffix: " min", label: "Avg Response Time" },
  { to: 98.7, suffix: "%", label: "Satisfaction Rate" },
];

const why = [
  { icon: Wrench, title: "Experienced Technicians", desc: "6+ years fixing every major brand of AC, fridge and washing machine in Lahore." },
  { icon: Clock, title: "24/7 Emergency Support", desc: "Round-the-clock service line. Same-day response within 8 minutes on average." },
  { icon: ShieldCheck, title: "Transparent Pricing", desc: "Diagnosis first, price approved, then repair. Zero hidden charges — ever." },
  { icon: Zap, title: "Guaranteed Quality Work", desc: "Genuine spare parts and written service warranty on every repair we deliver." },
];

const testimonials = [
  { name: "Ahmed Raza", area: "DHA Phase 5", rating: 5, text: "Called at 11pm, technician arrived in 20 minutes. Fixed inverter AC PCB the same night. Highly professional team." },
  { name: "Sadia Khan", area: "Johar Town", rating: 5, text: "Best fridge repair experience. Fair pricing, explained the compressor issue in detail and gave 3-month warranty." },
  { name: "Bilal Chaudhry", area: "Barki Road", rating: 5, text: "Deep chemical cleaning of two split ACs, cooling is back to brand-new. Punctual and neat work." },
  { name: "Ayesha Malik", area: "Model Town", rating: 5, text: "Front-load washing machine drum was stuck. Repaired in one visit, no upsell. Recommended." },
  { name: "Hamza Iqbal", area: "Gulberg", rating: 5, text: "Electrician handled our full house DB replacement safely. Very reasonable rates and clean work." },
  { name: "Nadia Fatima", area: "Cantt", rating: 5, text: "Sold my old refrigerator through them at a fair price. Doorstep inspection and instant payment." },
];

const faqs = [
  { q: "How quickly can a technician reach me in Lahore?", a: "Our average response time is 8 minutes for DHA, Cantt, Gulberg, Johar Town, Model Town and Barki Road. For other areas we usually arrive within 45 minutes." },
  { q: "Do you charge for the visit or diagnosis?", a: "No. Diagnosis is free. You only pay after we confirm the fault, share transparent pricing, and complete the repair with your approval." },
  { q: "Which AC, fridge and washing machine brands do you service?", a: "All major brands including Dawlance, Haier, Samsung, LG, Orient, PEL, Gree, TCL, Kenwood, Bosch, Whirlpool and more — both local and imported units." },
  { q: "Do you provide a warranty on repairs?", a: "Yes. All repairs include a written service warranty covering both parts and labour. Gas refills carry a cooling performance guarantee." },
  { q: "Are your prices fixed or negotiable?", a: "Prices are fixed and transparent. We share the full quote before starting work — no hidden charges, no surprise add-ons." },
  { q: "Do you buy old ACs, fridges and appliances?", a: "Yes. Call 03117799680 to schedule a free doorstep inspection. We evaluate and pay instantly at a fair market price." },
];

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-bg">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div className="animate-fade-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--cyan)]">
              <span className="h-2 w-2 rounded-full bg-[var(--cyan)] animate-pulse" /> 24/7 in Lahore · Same-day service
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--brand)] leading-[1.05]">
              Professional HVAC & Home Appliance <span className="text-[var(--cyan)]">Repair Services</span> in Lahore
            </h1>
            <p className="mt-5 text-lg text-[var(--muted-foreground)] max-w-xl">
              Fast 24/7 same-day repair, gas refilling, and maintenance at your doorstep. AC, fridge, washing machine and certified electrician work — done right, the first time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton size="lg" />
              <WhatsAppButton size="lg" variant="outline" />
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["FBR Registered", "24/7 Availability", "8-Min Response", "Zero Hidden Charges"].map((b) => (
                <span key={b} className="rounded-full border bg-[var(--card)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)] shadow-sm">✓ {b}</span>
              ))}
            </div>
          </div>
          <div className="relative animate-fade-up">
            <div className="overflow-hidden rounded-3xl border shadow-2xl">
              <img src={heroImg} alt="Expert technician repairing an inverter split AC in Lahore" width={1600} height={1100} className="h-full w-full object-cover" />
            </div>
            <div className="animate-float absolute -left-4 top-8 hidden rounded-2xl border bg-[var(--card)] p-3 shadow-xl sm:flex sm:items-center sm:gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--amber)]/15 text-[var(--amber)]"><Clock className="h-5 w-5" /></span>
              <div className="text-xs"><div className="font-bold text-[var(--brand)]">8 min avg</div><div className="text-[var(--muted-foreground)]">Response time</div></div>
            </div>
            <div className="animate-float absolute -right-4 bottom-6 hidden rounded-2xl border bg-[var(--card)] p-3 shadow-xl sm:flex sm:items-center sm:gap-2" style={{ animationDelay: "1s" }}>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--cyan)]/15 text-[var(--cyan)]"><ShieldCheck className="h-5 w-5" /></span>
              <div className="text-xs"><div className="font-bold text-[var(--brand)]">Warranty</div><div className="text-[var(--muted-foreground)]">On every repair</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <Section eyebrow="Our Services" title="Repairs handled by certified technicians" subtitle="From inverter AC gas top-ups to full house wiring — one team, one number, city-wide coverage.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.to} to={s.to} className="card-lift group block rounded-2xl border bg-[var(--card)] overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={s.img} alt={s.title} width={1200} height={900} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--cyan)]/12 text-[var(--cyan)]"><s.icon className="h-5 w-5" /></span>
                  <h3 className="font-bold text-[var(--brand)]">{s.title}</h3>
                </div>
                <p className="mt-3 text-sm text-[var(--muted-foreground)]">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--cyan)]">Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl border bg-[var(--brand)] text-[var(--brand-foreground)] p-8 md:p-12 shadow-xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl md:text-5xl font-extrabold text-[var(--cyan)]"><Counter to={s.to} suffix={s.suffix} /></div>
                <div className="mt-2 text-sm text-white/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <Section eyebrow="Why Choose Us" title="A repair partner Lahore trusts">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.title} className="card-lift rounded-2xl border bg-[var(--card)] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--amber)]/15 text-[var(--amber)]"><w.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold text-[var(--brand)]">{w.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">{w.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section eyebrow="Customer Reviews" title="What our Lahore customers say">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card-lift rounded-2xl border bg-[var(--card)] p-6">
              <div className="flex gap-0.5 text-[var(--amber)]">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]">“{t.text}”</p>
              <div className="mt-4 flex items-center gap-3 border-t pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--cyan)]/15 font-bold text-[var(--cyan)]">{t.name[0]}</div>
                <div>
                  <div className="text-sm font-bold text-[var(--brand)]">{t.name}</div>
                  <div className="text-xs text-[var(--muted-foreground)]">{t.area}, Lahore</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="FAQs" title="Frequently asked questions">
        <FAQ items={faqs} />
      </Section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl bg-gradient-to-br from-[var(--brand)] to-[var(--cyan)] p-8 md:p-12 text-white shadow-xl">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold">AC not cooling? Fridge dead? Machine leaking?</h3>
              <p className="mt-2 text-white/85">One call and a certified technician is on the way — anywhere in Lahore, any time of day.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[var(--brand)] shadow hover:brightness-95"><Phone className="h-4 w-4" /> Call {BUSINESS.phone}</a>
              <WhatsAppButton size="md" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
