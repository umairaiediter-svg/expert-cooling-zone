import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS, waLink } from "./contact";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0">
      <div className="flex items-center gap-2 rounded-full border bg-[var(--card)]/90 p-1.5 shadow-2xl backdrop-blur">
        <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex items-center gap-2 rounded-full bg-[var(--cyan)] px-4 py-2.5 text-sm font-semibold text-[var(--cyan-foreground)] shadow hover:brightness-110">
          <Phone className="h-4 w-4" /> <span className="hidden xs:inline">Call </span>{BUSINESS.phone}
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--amber)] px-4 py-2.5 text-sm font-semibold text-[var(--amber-foreground)] shadow hover:brightness-110">
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}