import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import img from "@/assets/appliances.jpg";

export const Route = createFileRoute("/services/buy-sell")({
  head: () => ({
    meta: [
      { title: "Buy & Sell Used Appliances Lahore | Expert Cooling Zone" },
      { name: "description", content: "Sell or buy used ACs, refrigerators and home appliances in Lahore. Free doorstep inspection and fair price quotes. Call 03117799680." },
      { property: "og:title", content: "Buy & Sell Used Appliances in Lahore" },
      { property: "og:description", content: "Doorstep inspection, fair pricing, instant payment." },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="Buy & Sell Appliances"
      title="Sell or Upgrade Used ACs, Fridges & Home Appliances"
      subtitle="Get a fair market price for your used appliance with free doorstep inspection — or pick up a certified pre-owned unit backed by our service warranty."
      image={img}
      bullets={[
        "Used split & window ACs",
        "Refrigerators & freezers",
        "Washing machines & dryers",
        "LED TVs & microwaves",
        "Free doorstep inspection",
        "Instant cash payment",
      ]}
      sections={[
        { heading: "Sell Your Old Appliance", body: "Call us, share brand and photos, and we schedule a same-day doorstep inspection. Fair quote, no obligation." },
        { heading: "Buy Certified Pre-Owned", body: "Every unit we resell is technician-inspected, deep cleaned and comes with a 30-day service warranty." },
        { heading: "Trade-In & Upgrade", body: "Trade in your old AC or fridge against a better one and pay only the difference." },
        { heading: "Bulk & Corporate Deals", body: "Guesthouses, offices and hostels: get bulk pricing on refurbished appliances with installation included." },
      ]}
      faqs={[
        { q: "How do I sell my old AC or fridge?", a: "Call or WhatsApp 03117799680 with a couple of photos. We schedule a free doorstep inspection and pay in cash on the spot." },
        { q: "Do the used units come with a warranty?", a: "Yes. Every resold appliance is technician-tested and covered by a 30-day service warranty." },
        { q: "Do you offer trade-in?", a: "Yes. We deduct your old unit's value from the price of any refurbished unit you buy from us." },
      ]}
    />
  ),
});