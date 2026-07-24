import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import img from "@/assets/electrician.jpg";

export const Route = createFileRoute("/services/electrician")({
  head: () => ({
    meta: [
      { title: "Professional Electrician Services Lahore | Expert Cooling Zone" },
      { name: "description", content: "Certified electricians for house wiring, circuit breakers, switchboards and short-circuit fault repair in Lahore. Call 03117799680." },
      { property: "og:title", content: "Professional Electrician Services Lahore" },
      { property: "og:description", content: "House wiring, DB boards, breakers, fault repair — safe, insured work." },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="Electrician Services"
      title="Certified Electrician for Wiring, Breakers & Fault Repair"
      subtitle="Complete residential electrical work — from a single tripping breaker to full house rewiring. Safe, code-compliant and insured."
      image={img}
      bullets={[
        "Full house wiring",
        "DB & MCB installation",
        "Circuit breaker maintenance",
        "Short-circuit fault repair",
        "Switchboard & socket fix",
        "Voltage stabilizer setup",
      ]}
      sections={[
        { heading: "House Wiring & Rewiring", body: "New construction wiring, complete rewiring of old homes, conduit runs and load balancing." },
        { heading: "DB Boards & Circuit Breakers", body: "Distribution board upgrades, MCB / RCCB installation, breaker replacement and load testing." },
        { heading: "Fault & Short-Circuit Diagnostics", body: "Line tracing, insulation testing, earthing and leakage current diagnosis with proper meters." },
        { heading: "Switchboards, Sockets & Fittings", body: "Modular switchboards, LED lighting, ceiling fans and exhaust fitting with clean, concealed finishing." },
      ]}
      faqs={[
        { q: "Can you handle full house rewiring?", a: "Yes. We handle complete rewiring for homes of any size, including DB upgrade, earthing and safety testing." },
        { q: "Are your electricians certified?", a: "Yes. Our electricians are trained and insured, and we follow WAPDA/LESCO installation standards." },
        { q: "Do you work on commercial properties too?", a: "Yes, we take on shops, small offices and warehouses in addition to residential jobs." },
      ]}
    />
  ),
});