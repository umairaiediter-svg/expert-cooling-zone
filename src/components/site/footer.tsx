import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Snowflake } from "lucide-react";
import { BUSINESS } from "./contact";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-[var(--brand)] text-[var(--brand-foreground)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--cyan)]">
              <Snowflake className="h-5 w-5" />
            </span>
            Expert Cooling Zone
          </div>
          <p className="mt-3 text-sm text-white/70 leading-relaxed">
            FBR-registered HVAC & home appliance repair company serving all major areas of Lahore with 24/7 rapid response.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white/60">Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/services/ac-repair" className="hover:text-[var(--cyan)]">AC Repair</Link></li>
            <li><Link to="/services/fridge-repair" className="hover:text-[var(--cyan)]">Fridge Repair</Link></li>
            <li><Link to="/services/washing-machine" className="hover:text-[var(--cyan)]">Washing Machine</Link></li>
            <li><Link to="/services/electrician" className="hover:text-[var(--cyan)]">Electrician</Link></li>
            <li><Link to="/services/buy-sell" className="hover:text-[var(--cyan)]">Buy & Sell</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white/60">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-[var(--cyan)]">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--cyan)]">Contact Us</Link></li>
            <li><Link to="/policies" className="hover:text-[var(--cyan)]">Policies</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white/60">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-[var(--cyan)]" /><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phone}</a></li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-[var(--cyan)]" /><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-[var(--cyan)]" />{BUSINESS.address}</li>
            <li className="flex items-start gap-2"><Clock className="h-4 w-4 mt-0.5 text-[var(--cyan)]" />Open 24 hours — 7 days a week</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Expert Cooling Zone. All rights reserved.</span>
          <span>Serving {BUSINESS.areas.join(" · ")} & all Lahore.</span>
        </div>
      </div>
    </footer>
  );
}