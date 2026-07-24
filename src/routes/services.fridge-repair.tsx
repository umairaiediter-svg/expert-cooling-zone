import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import img from "@/assets/fridge.jpg";

export const Route = createFileRoute("/services/fridge-repair")({
  head: () => ({
    meta: [
      { title: "Fridge & Refrigerator Repair Lahore | Expert Cooling Zone" },
      { name: "description", content: "Dawlance, Haier, Samsung, Orient, PEL fridge repair in Lahore — compressor, gas refill, thermostat, freezer leaks. Call 03117799680." },
      { property: "og:title", content: "Fridge & Refrigerator Repair Lahore" },
      { property: "og:description", content: "Doorstep fridge repair for all major brands, same day." },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="Fridge & Refrigerator Repair"
      title="Dawlance, Haier, Samsung, Orient & PEL Fridge Repair"
      subtitle="Not cooling? Ice building up? Water leaking? Our fridge specialists carry parts on the van and finish most repairs in a single visit."
      image={img}
      bullets={[
        "Cooling & no-frost issues",
        "Compressor & relay repair",
        "Gas refilling & leak fix",
        "Thermostat & sensor replacement",
        "Door seal & gasket change",
        "Freezer defrost & water leaks",
      ]}
      sections={[
        { heading: "Cooling Failure Diagnosis", body: "Full electrical and cooling-cycle diagnosis. We check compressor, relay, capacitor, thermostat and gas pressure before proposing a fix." },
        { heading: "Compressor Repair & Replacement", body: "Rotary and reciprocating compressor testing, rewinding and OEM replacement for all major brands." },
        { heading: "Gas Refilling & Leak Repair", body: "Vacuum pump service, brazed leak repair and precise R-134a / R-600a charging." },
        { heading: "Thermostat, PCB & Sensor Work", body: "No-frost sensor, defrost timer, PCB board and control panel replacement — genuine spare parts only." },
      ]}
      faqs={[
        { q: "My fridge is running but not cooling — what's the fix?", a: "Common causes are low gas, faulty compressor relay, thermostat, or a blocked no-frost sensor. We diagnose free of charge and quote a fixed repair price." },
        { q: "Do you service imported fridges (Samsung, LG, Bosch)?", a: "Yes, our technicians have brand-specific training and use OEM parts for both local and imported refrigerators." },
        { q: "Is there a warranty on fridge repair?", a: "Yes. Every repair carries a written warranty on both parts and labour." },
      ]}
    />
  ),
});