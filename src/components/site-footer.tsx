import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const pages = [
  { to: "/", label: "Home" },
  { to: "/exhibits", label: "Exhibits" },
  { to: "/visit", label: "Visit" },
  { to: "/about", label: "About" },
] as const;

const social: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path
          fill="currentColor"
          d="M14.2 8.4V6.9c0-.7.4-1 1.1-1H17V3.4h-2.2C12.2 3.4 11 4.8 11 7v1.4H9v2.6h2V20.5h3.2v-9.5h2.2l.3-2.6h-2.5z"
        />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path
          fill="currentColor"
          d="M14.2 3.2c.4 2.4 1.8 4.1 4.1 4.5v2.6c-1.4 0-2.7-.4-4-1.2v6.4c0 3.3-2.6 5.7-5.8 5.7S2.7 18.8 2.7 15.5c0-3.2 2.5-5.6 5.6-5.7v2.7c-1.6.1-2.9 1.4-2.9 3 0 1.7 1.4 3 3.1 3s3.1-1.3 3.1-3V3.2h2.6z"
        />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path
          fill="currentColor"
          d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.4 7.6.4 7.6.4s5.8 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10.2 15.2V8.8L15.5 12l-5.3 3.2z"
        />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path
          fill="currentColor"
          d="M14.6 3.2h2.5l-5.5 6.3L18.4 20.8h-4.6l-3.6-5.3-4.1 5.3H3.6l5.9-6.7L3.4 3.2h4.7l3.2 4.8 3.3-4.8zm-.9 15.8h1.4L8.2 4.8H6.7l7 14.2z"
        />
      </svg>
    ),
  },
];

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
          <ul className="mt-6 flex gap-2">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink hover:border-forest hover:text-forest"
                >
                  {item.icon}
                </a>
              </li>
            ))}
          </ul>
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
