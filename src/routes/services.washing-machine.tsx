import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import img from "@/assets/washing.jpg";

export const Route = createFileRoute("/services/washing-machine")({
  head: () => ({
    meta: [
      { title: "Washing Machine Repair Lahore — Auto & Semi | Expert Cooling Zone" },
      { name: "description", content: "Automatic, semi-automatic, front-load and top-load washing machine repair in Lahore. Drum, motor, drainage and leakage fixes." },
      { property: "og:title", content: "Washing Machine Repair Lahore" },
      { property: "og:description", content: "Front load, top load, semi and fully automatic — same-day repair." },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="Washing Machine Repair"
      title="Automatic, Semi-Automatic, Front & Top Load Repair"
      subtitle="Drum stuck, motor humming, water not draining, spin not working? Our machine specialists fix all makes on-site with genuine spare parts."
      image={img}
      bullets={[
        "Drum & bearing repair",
        "Motor & pulley replacement",
        "Drainage & pump fix",
        "Water leakage repair",
        "Timer & PCB troubleshooting",
        "Door lock & belt change",
      ]}
      sections={[
        { heading: "Drum, Bearing & Belt Repair", body: "Noisy or wobbling drum, worn bearings, snapped belt and unbalanced spin — repaired on-site." },
        { heading: "Motor & Pulley Service", body: "Motor rewinding, carbon brush replacement, pulley alignment and speed sensor repair." },
        { heading: "Drainage & Water Leakage", body: "Blocked pump filters, cracked hoses, faulty inlet valves and drum seal leakage fully resolved." },
        { heading: "PCB, Timer & Control Repair", body: "Fully automatic timer, PCB board and program selector fault diagnosis and replacement." },
      ]}
      faqs={[
        { q: "My washing machine won't drain — what could it be?", a: "Usually a blocked drain pump filter, kinked outlet hose, or a faulty drain pump. All three are fixable in a single visit." },
        { q: "Do you repair front-load automatic washers?", a: "Yes, all front-load, top-load, semi and fully automatic models across all major brands." },
        { q: "Do you carry parts with you?", a: "Yes. Our vans carry the most common belts, motors, bearings, hoses and PCB modules to complete repairs in one visit." },
      ]}
    />
  ),
});