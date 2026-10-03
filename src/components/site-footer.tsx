import { Link } from "@tanstack/react-router";

const pages = [
  { to: "/", label: "Home" },
  { to: "/exhibits", label: "Exhibits" },
  { to: "/visit", label: "Visit" },
  { to: "/about", label: "About" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <img
            src="/media/logo-wide.png?v=2"
            alt="Global Wildlife Discovery Museum"
            className="h-auto w-full max-w-md"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            A project of the Robert S. Howard Foundation. Architecture by Prest
            Vuksic Greenwood, Palm Desert.
          </p>
        </div>
        <div className="md:col-span-3 md:pt-2">
          <p className="text-xs uppercase tracking-widest text-gold-ink">The site</p>
          <address className="mt-3 text-sm not-italic leading-relaxed text-ink">
            69934 Highway 111
            <br />
            Rancho Mirage, California 92270
            <br />
            At Mirage Cove Drive
          </address>
        </div>
        <div className="md:col-span-3 md:pt-2">
          <p className="text-xs uppercase tracking-widest text-gold-ink">Pages</p>
          <ul className="mt-3 space-y-2 text-sm">
            {pages.map((page) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  className="text-ink underline decoration-gold underline-offset-4"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-5 text-xs leading-relaxed text-muted">
          Approved by the City of Rancho Mirage on January 15, 2026. The museum
          is not open. Hours and tickets will be posted here before the doors
          do.
        </p>
      </div>
    </footer>
  );
}