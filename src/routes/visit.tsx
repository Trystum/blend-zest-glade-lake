import { createFileRoute } from "@tanstack/react-router";
import { VisitNote } from "@/components/visit-note";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [{ title: "Visit — Global Wildlife Discovery Museum" }],
  }),
  component: VisitPage,
});

const MAP_QUERY = "69934 Highway 111, Rancho Mirage, CA 92270";
const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

function VisitPage() {
  return (
    <main>
      <header className="mx-auto max-w-6xl px-6 pb-10 pt-14 md:pt-20">
        <p className="text-xs uppercase tracking-widest text-gold-ink">Visit</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl text-ink md:text-6xl">
          The corner is real. The hours are not posted yet.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          Anticipated opening 2027. Until then, this page is how you arrive, and
          a note you can keep on this device for the day the doors do.
        </p>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 md:grid-cols-2">
        <dl className="divide-y divide-line border-y border-line">
          <Fact term="Address" detail="69934 Highway 111, Rancho Mirage, California 92270" />
          <Fact term="Corner" detail="Highway 111 and Mirage Cove Drive" />
          <Fact
            term="From the highway"
            detail="Right-in, right-out on Highway 111. A bus drop-off sits in front of the building."
          />
          <Fact
            term="Overflow"
            detail="A separate lot off Mirage Cove Drive, for buses, special events, and groups. Sixteen spaces on the south parcel, about 480 feet back to the door."
          />
          <Fact term="Main lot" detail="Eighty-nine spaces with the building." />
          <Fact term="Plaza" detail="An outdoor plaza with a fountain." />
          <Fact
            term="Inside"
            detail="A lobby, a coffee shop, a gift shop, offices, storage, and restrooms."
          />
          <Fact term="Hours" detail="Not set. Tickets are not on sale." />
        </dl>
        <div>
          <iframe
            title="Map showing 69934 Highway 111, Rancho Mirage"
            src={MAP_SRC}
            className="h-80 w-full border border-line"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={DIRECTIONS}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-11 items-center text-sm text-ink underline decoration-gold underline-offset-4"
          >
            Directions in Google Maps
          </a>
        </div>
      </section>

      <section id="note" className="scroll-mt-28 border-t border-line bg-paper/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-widest text-gold-ink">A note</p>
            <h2 className="mt-3 font-display text-5xl text-ink">For the day it opens.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Party, season, and what you want to stand in front of. Saved in
              this browser only. Not a ticket and not a reservation.
            </p>
          </div>
          <div className="md:col-span-8">
            <VisitNote />
          </div>
        </div>
      </section>
    </main>
  );
}

function Fact({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-6">
      <dt className="text-xs uppercase tracking-widest text-gold-ink">{term}</dt>
      <dd className="text-sm leading-relaxed text-ink sm:col-span-2">{detail}</dd>
    </div>
  );
}
