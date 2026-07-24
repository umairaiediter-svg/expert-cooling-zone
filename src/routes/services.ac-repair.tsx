import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import img from "@/assets/hero-ac.jpg";

export const Route = createFileRoute("/services/ac-repair")({
  head: () => ({
    meta: [
      { title: "AC Repair Lahore — Gas Refill, Inverter & Split | Expert Cooling Zone" },
      { name: "description", content: "Split, inverter and window AC repair in Lahore. Gas refilling, compressor repair, deep chemical cleaning. Call 03117799680." },
      { property: "og:title", content: "AC Repair Lahore — Gas Refill, Inverter & Split" },
      { property: "og:description", content: "Same-day AC repair and gas refilling across Lahore, 24/7." },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="AC Repair & Maintenance"
      title="Split, Inverter & Window AC Repair in Lahore"
      subtitle="Cooling not cold? Water leaking? Tripping breaker? Our technicians diagnose and fix all AC brands the same day — with genuine parts and a written warranty."
      image={img}
      bullets={[
        "Gas refilling with pressure test",
        "Compressor & capacitor repair",
        "Deep chemical service cleaning",
        "Inverter PCB fault diagnosis",
        "Split & window installation",
        "Preventive AMC contracts",
      ]}
      sections={[
        { heading: "AC Gas Refilling (R-22, R-410A, R-32)", body: "Complete leak detection, vacuuming and gas top-up using calibrated gauges. Cooling performance guaranteed after refill.", points: ["Leak testing with electronic detector", "Full vacuum before charge", "Post-fill cooling verification"] },
        { heading: "Compressor Repair & Replacement", body: "Compressor testing, winding checks and rewinding or genuine replacement for all split, window and inverter units.", points: ["Genuine OEM compressors", "Bench-tested before installation", "Warranty on parts & labour"] },
        { heading: "Deep Chemical Cleaning", body: "Indoor and outdoor unit chemical service to restore airflow, remove foul smell and improve cooling by up to 30%.", points: ["Coil chemical wash", "Blower & drain pan cleaning", "Fin straightening"] },
        { heading: "Inverter & Split Diagnosis", body: "PCB troubleshooting, sensor replacement, IPM module and communication fault repair for Haier, Gree, Dawlance, Orient, Samsung and more.", points: ["Error code decoding", "PCB-level repair", "Sensor & thermistor replacement"] },
      ]}
      faqs={[
        { q: "How much does AC gas refilling cost in Lahore?", a: "Pricing depends on tonnage and gas type (R-22, R-410A, R-32). We quote a fixed price after leak testing and only proceed with your approval." },
        { q: "Do you repair inverter ACs?", a: "Yes. We handle PCB-level repair, IPM modules, sensors and communication faults for all major inverter AC brands." },
        { q: "How long does a full service take?", a: "A standard chemical service takes 45–90 minutes per unit. Gas refilling with leak testing takes about 60 minutes." },
        { q: "Do you provide installation for new ACs?", a: "Yes. We do full split and window AC installation including brackets, copper piping, drainage and stabilizer wiring." },
      ]}
    />
  ),
});