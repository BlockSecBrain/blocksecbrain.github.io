"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown, ArrowRight } from "lucide-react";
import { Wordmark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { PRIMARY_NAV, SITE, type NavGroup } from "@/lib/site";

/** One-line orientation shown beside each mega-menu panel. */
const GROUP_INTRO: Record<string, string> = {
  Services: "Independent technical assessments across applications, infrastructure, devices and people.",
  "Product Security": "Assessments that help manufacturers meet product security requirements.",
  Industries: "How our assessments apply to the sectors we work with.",
  Resources: "Free tools and reference material from our team.",
  Company: "Who we are, how we work and how to engage us.",
};

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navRef = React.useRef<HTMLDivElement>(null);

  // Menu links close the panel themselves (onClick), so no route-change effect is needed.
  // Escape closes and returns focus; a click or focus outside closes.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const label = open;
        setOpen(null);
        navRef.current
          ?.querySelector<HTMLButtonElement>(`button[data-group="${label}"]`)
          ?.focus();
      }
    };
    const onAway = (e: Event) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onAway);
    document.addEventListener("focusin", onAway);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onAway);
      document.removeEventListener("focusin", onAway);
    };
  }, [open]);

  const groupActive = (g: NavGroup) =>
    g.items.some((i) => !i.href.includes("#") && pathname === i.href) ||
    (g.href === "/industries" && pathname === "/industries");

  const current = PRIMARY_NAV.find((g) => g.label === open);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line-1 bg-[var(--nav-bg)]">
      <div ref={navRef}>
        <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="flex items-center no-underline" aria-label={`${SITE.name} home`}>
            <Wordmark markSize={30} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {PRIMARY_NAV.map((g) => {
              const isOpen = open === g.label;
              return (
                <button
                  key={g.label}
                  type="button"
                  data-group={g.label}
                  aria-expanded={isOpen}
                  aria-controls="mega-panel"
                  onClick={() => setOpen(isOpen ? null : g.label)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setOpen(g.label);
                      requestAnimationFrame(() =>
                        navRef.current?.querySelector<HTMLAnchorElement>("#mega-panel a")?.focus(),
                      );
                    }
                  }}
                  className={`relative flex h-[72px] items-center gap-1 px-3.5 text-[0.9375rem] font-medium transition-colors hover:text-fg-0 ${
                    isOpen || groupActive(g) ? "text-fg-0" : "text-fg-1"
                  } ${
                    groupActive(g)
                      ? "after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:bg-brand"
                      : ""
                  }`}
                >
                  {g.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-4 text-fg-2 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/contact">Request an Assessment</Link>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-sm overflow-y-auto border-line-1 bg-bg-0 p-0">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <nav aria-label="Mobile" className="flex flex-col p-5 pt-14">
                  <Link
                    href="/"
                    className="flex min-h-12 items-center border-b border-line-1 text-base font-medium text-fg-0 no-underline"
                    onClick={() => setMobileOpen(false)}
                  >
                    Home
                  </Link>
                  {PRIMARY_NAV.map((g) => (
                    <details key={g.label} className="group border-b border-line-1">
                      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-base font-medium text-fg-0 [&::-webkit-details-marker]:hidden">
                        {g.label}
                        <ChevronDown aria-hidden="true" className="size-4 text-fg-2 transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="pb-3">
                        {g.items.map((i) => (
                          <li key={i.href}>
                            <Link
                              href={i.href}
                              className="flex min-h-11 items-center pl-3 text-[0.9375rem] text-fg-1 no-underline hover:text-brand"
                              onClick={() => setMobileOpen(false)}
                            >
                              {i.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                  <Button asChild className="mt-6">
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      Request an Assessment
                    </Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mega panel: one shared region below the bar */}
        <div
          id="mega-panel"
          hidden={!current}
          className="absolute inset-x-0 top-full hidden border-b border-line-1 bg-bg-0 shadow-[var(--shadow-overlay)] lg:block [&[hidden]]:hidden"
        >
          {current ? (
            <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-8 py-9 lg:grid-cols-[1fr_2.4fr]">
              <div className="border-r border-line-1 pr-10">
                <p className="text-lg font-semibold text-fg-0">{current.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-1">{GROUP_INTRO[current.label]}</p>
                {current.href ? (
                  <Link
                    href={current.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold no-underline"
                    onClick={() => setOpen(null)}
                  >
                    View all {current.label.toLowerCase()}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                ) : null}
              </div>
              <ul className={`grid content-start gap-x-8 ${current.items.length > 6 ? "sm:grid-cols-2" : ""}`}>
                {current.items.map((i) => (
                  <li key={i.href}>
                    <Link
                      href={i.href}
                      aria-current={pathname === i.href ? "page" : undefined}
                      className="flex min-h-11 items-center justify-between gap-3 border-b border-line-1 text-[0.9375rem] font-medium text-fg-0 no-underline transition-colors hover:text-brand aria-[current=page]:text-brand"
                      onClick={() => setOpen(null)}
                    >
                      {i.label}
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-fg-2" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
