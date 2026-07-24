import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS, waLink } from "./contact";

type Props = { size?: "sm" | "md" | "lg"; variant?: "solid" | "outline"; className?: string };

const sizes = {
  sm: "h-9 px-3 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-14 px-7 text-base gap-2.5",
};

export function CallButton({ size = "md", variant = "solid", className = "" }: Props) {
  const base = variant === "solid"
    ? "bg-[var(--cyan)] text-[var(--cyan-foreground)] hover:brightness-110"
    : "border border-[var(--cyan)] text-[var(--cyan)] hover:bg-[var(--cyan)]/10 bg-transparent";
  return (
    <a href={`tel:${BUSINESS.phoneTel}`}
      className={`inline-flex items-center justify-center rounded-full font-semibold shadow-sm transition-all ${sizes[size]} ${base} ${className}`}>
      <Phone className="h-4 w-4" /> Call {BUSINESS.phone}
    </a>
  );
}

export function WhatsAppButton({ size = "md", variant = "solid", className = "", message }: Props & { message?: string }) {
  const base = variant === "solid"
    ? "bg-[var(--amber)] text-[var(--amber-foreground)] hover:brightness-110"
    : "border border-[var(--amber)] text-[var(--amber)] hover:bg-[var(--amber)]/10 bg-transparent";
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full font-semibold shadow-sm transition-all ${sizes[size]} ${base} ${className}`}>
      <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
    </a>
  );
}