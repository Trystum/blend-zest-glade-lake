import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home", exact: true },
  { to: "/exhibits", label: "Exhibits", exact: false },
  { to: "/visit", label: "Visit", exact: false },
  { to: "/about", label: "About", exact: false },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:h-20 md:px-6">
        <Link to="/" className="min-w-0 shrink" aria-label="Global Wildlife Discovery Museum, home">
          <img src="/media/logo-wide.png?v=2" alt="" className="h-11 w-auto max-w-[68vw] object-contain md:h-14" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted hover:text-ink"
              activeProps={{ className: "text-sm text-ink" }}
              activeOptions={{ exact: link.exact }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/visit"
            hash="note"
            className="inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream hover:bg-deep"
          >
            Plan a visit
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-cream px-5 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="flex min-h-11 items-center font-display text-3xl text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to="/visit"
                hash="note"
                className="inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream"
              >
                Plan a visit
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
