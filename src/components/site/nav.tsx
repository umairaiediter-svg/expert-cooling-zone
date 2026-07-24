import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ChevronDown, Snowflake } from "lucide-react";
import { BUSINESS } from "./contact";

const SERVICES = [
  { to: "/services/ac-repair", label: "AC Repair" },
  { to: "/services/fridge-repair", label: "Fridge Repair" },
  { to: "/services/washing-machine", label: "Washing Machine" },
  { to: "/services/electrician", label: "Electrician" },
  { to: "/services/buy-sell", label: "Buy & Sell" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[var(--brand)] text-[var(--brand-foreground)] text-xs md:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2">
          <span className="truncate">24/7 Service Line: <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold underline-offset-4 hover:underline">{BUSINESS.phone}</a></span>
          <span className="hidden sm:inline opacity-80">{BUSINESS.address.replace(", Pakistan", "")}</span>
        </div>
      </div>
      <nav className={`glass-header transition-shadow ${scrolled ? "shadow-md" : ""}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-[var(--brand)]">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--cyan)] text-[var(--cyan-foreground)]">
              <Snowflake className="h-5 w-5" />
            </span>
            <span className="text-lg tracking-tight">Expert Cooling Zone</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1 text-sm font-medium">
            <NavLink to="/">Home</NavLink>
            <li className="relative" onMouseEnter={() => setSvcOpen(true)} onMouseLeave={() => setSvcOpen(false)}>
              <button className="flex items-center gap-1 rounded-full px-3 py-2 hover:bg-[var(--muted)]">
                Services <ChevronDown className="h-4 w-4" />
              </button>
              {svcOpen && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="min-w-56 rounded-2xl border bg-[var(--card)] p-2 shadow-xl">
                    {SERVICES.map((s) => (
                      <Link key={s.to} to={s.to} className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--muted)]">{s.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/contact">Contact Us</NavLink>
            <NavLink to="/policies">Policies</NavLink>
          </ul>

          <div className="flex items-center gap-2">
            <a href={`tel:${BUSINESS.phoneTel}`} className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--cyan)] px-4 py-2 text-sm font-semibold text-[var(--cyan-foreground)] shadow-sm hover:brightness-110">
              <Phone className="h-4 w-4" /> {BUSINESS.phone}
            </a>
            <button className="lg:hidden grid h-10 w-10 place-items-center rounded-xl border" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden border-t bg-[var(--card)] px-4 py-3">
            <MobileLink to="/" onClick={() => setOpen(false)}>Home</MobileLink>
            <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Services</div>
            {SERVICES.map((s) => <MobileLink key={s.to} to={s.to} onClick={() => setOpen(false)}>{s.label}</MobileLink>)}
            <MobileLink to="/about" onClick={() => setOpen(false)}>About Us</MobileLink>
            <MobileLink to="/contact" onClick={() => setOpen(false)}>Contact Us</MobileLink>
            <MobileLink to="/policies" onClick={() => setOpen(false)}>Policies</MobileLink>
          </div>
        )}
      </nav>
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="block rounded-full px-3 py-2 hover:bg-[var(--muted)]" activeProps={{ className: "bg-[var(--muted)] text-[var(--cyan)]" }} activeOptions={{ exact: to === "/" }}>
        {children}
      </Link>
    </li>
  );
}

function MobileLink({ to, children, onClick }: { to: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link to={to} onClick={onClick} className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--muted)]">{children}</Link>
  );
}