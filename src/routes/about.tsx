import { createFileRoute } from "@tanstack/react-router";
import { plan } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About — Global Wildlife Discovery Museum" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <header className="mx-auto max-w-6xl px-6 pb-10 pt-14 md:pt-20">
        <p className="text-xs uppercase tracking-widest text-gold-ink">About</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl text-ink md:text-6xl">
          The rock was already here.
        </h1>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 md:grid-cols-12">
        <div className="md:col-span-7">
          <figure>
            <img
              src="/media/building.webp"
              alt="Architectural rendering of the museum entry, copper roof, glass, fountain plaza, and the rock behind"
              className="w-full"
            />
            <figcaption className="mt-3 text-xs uppercase tracking-widest text-muted">
              Entry plaza. The roof, the glass, and the outcrop left in place.
            </figcaption>
          </figure>
          <div className="mt-10 max-w-xl space-y-5 text-sm leading-relaxed text-ink md:text-base">
            <p>
              Before this corner was a museum, it held a restaurant. The Chart
              House opened in 1978 on the rock at Highway 111 and Mirage Cove
              Drive. Fire took it; the building came down in 2013. The outcrop
              stayed, rising to about 370 feet.
            </p>
            <p>
              The Global Wildlife Discovery Museum is planned for that same
              ground. Three parcels become one site of 6.78 acres. About 3.21
              acres of that is rock. The building is a single story, 21,967
              square feet, cut into the hillside instead of set on top of it —
              a cut on the order of 220 feet long, deep enough in places to
              meet the slope.
            </p>
            <p>
              The building holds a lobby, a coffee shop, a gift shop, offices,
              storage, and restrooms. Outside that: an outdoor plaza with a
              fountain, a main parking lot, and an overflow lot with its own
              drive off Mirage Cove Drive. A bus drop-off sits in front of the
              building. The overflow lot is for buses, special events, and
              groups.
            </p>
            <p>{plan.displays}</p>
          </div>
        </div>

        <aside className="md:col-span-5">
          <dl className="divide-y divide-line border-y border-line">
            <Row term="Public name" detail="Global Wildlife Discovery Museum" />
            <Row
              term="Also on the city’s papers"
              detail="Howard World Wildlife Museum"
            />
            <Row term="Owner" detail="Robert S. Howard Foundation" />
            <Row
              term="Architect"
              detail="Prest Vuksic Greenwood Architects, Palm Desert"
            />
            <Row
              term="Approval"
              detail="Rancho Mirage City Council, January 15, 2026. Mitigated negative declaration adopted."
            />
            <Row term="Opening" detail="Anticipated 2027. No public hours yet." />
          </dl>
          <p className="mt-8 text-sm leading-relaxed text-muted">
            The working drawings, the steel, and the day a shovel starts are
            not this site’s business. What is public is the place, the plan,
            and the name on the door.
          </p>
        </aside>
      </div>
    </main>
  );
}

function Row({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="py-4">
      <dt className="text-xs uppercase tracking-widest text-gold-ink">{term}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-ink">{detail}</dd>
    </div>
  );
}
