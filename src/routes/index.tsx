import { createFileRoute, Link } from "@tanstack/react-router";
import { exhibits, facts } from "@/lib/content";
import { ExhibitFilm } from "@/components/exhibit-film";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          poster="/media/animals-still.jpg"
          aria-hidden="true"
        >
          <source src="/media/animals.mp4?v=5" type="video/mp4" />
        </video>
        <img
          src="/media/animals-still.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover motion-reduce:block"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-16 pt-14 text-center md:pt-20">
        <p className="text-xs font-medium uppercase tracking-widest text-gold-ink">
          Rancho Mirage, California
        </p>
        <h1 className="mt-8 w-full">
          <img
            src="/media/logo.png?v=10"
            alt="Global Wildlife Discovery Museum"
            className="mx-auto w-full max-w-xl"
          />
        </h1>
        <p className="mt-8 max-w-xl font-display text-3xl leading-snug text-ink md:text-4xl">
          A museum for the wildlife of the world, set into the rock above Highway 111.
        </p>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted md:text-base">
          Galleries, conservation labs, a coffee shop, and a plaza with a fountain
          beneath the outcrop. The doors are not open. Anticipated opening 2027.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/exhibits"
            className="inline-flex min-h-11 items-center bg-forest px-5 text-sm text-cream hover:bg-deep"
          >
            See the exhibits
          </Link>
          <Link
            to="/visit"
            className="inline-flex min-h-11 items-center border border-gold px-5 text-sm text-gold-ink"
          >
            Plan a visit
          </Link>
        </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl items-center px-6 py-10 md:py-14" aria-hidden="true">
        <div className="h-px w-full bg-forest" />
      </div>

      <figure className="mx-auto max-w-6xl px-6">
        <video
          className="w-full motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          poster="/media/building.webp"
          aria-label="Architectural rendering of the museum: a copper roof over a glass entry, a fountain plaza, and the rock outcrop behind"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
        <img
          src="/media/building.webp"
          alt="Architectural rendering of the museum: a copper roof over a glass entry, a fountain plaza, and the rock outcrop behind"
          className="hidden w-full motion-reduce:block"
        />
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-3 text-xs uppercase tracking-widest text-muted">
          <span>The building</span>
          <span>Plaza, fountain, and the rock</span>
        </figcaption>
      </figure>

      <section className="mx-auto mt-4 max-w-6xl px-6" aria-label="Project facts">
        <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="border-line px-2 py-8 sm:px-6 [&:nth-child(odd)]:border-r md:border-r md:last:border-r-0">
              <dt className="font-display text-4xl tabular-nums text-ink md:text-5xl">{fact.value}</dt>
              <dd className="mt-2 text-sm text-muted">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <p className="text-xs uppercase tracking-widest text-gold-ink">The rooms</p>
          <h2 className="mt-3 font-display text-5xl text-ink md:text-6xl">
            Five galleries, still ahead of the floor.
          </h2>
        </div>
        <p className="text-base leading-relaxed text-muted md:col-span-6 md:col-start-7">
          Interactive exhibits, virtual habitats, conservation labs, and live
          educational events. Display areas show animals, birds, reptiles,
          flora, and fauna in their natural environment. These films are
          studies of that life — not photographs of finished galleries.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-px bg-line px-6 pb-20 sm:grid-cols-2" aria-label="Gallery preview">
        {exhibits.slice(0, 4).map((exhibit) => (
          <Link
            key={exhibit.id}
            to="/exhibits"
            hash={exhibit.id}
            className="group bg-cream"
          >
            <ExhibitFilm poster={exhibit.image} alt={exhibit.alt} />
            <div className="px-1 py-5">
              <p className="text-xs uppercase tracking-widest text-gold-ink">
                {exhibit.index} · {exhibit.realm}
              </p>
              <h3 className="mt-2 font-display text-4xl text-ink group-hover:text-forest">
                {exhibit.title}
              </h3>
              <p className="mt-2 max-w-md text-sm text-muted">{exhibit.lede}</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="bg-deep text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
          <ExhibitFilm
            poster="/media/lab.jpg"
            alt="Oak table, glass specimen cases, and a microscope in soft light"
          />
          <div>
            <p className="text-xs uppercase tracking-widest text-blush">The lab</p>
            <h2 className="mt-3 font-display text-5xl">A name is a kind of care.</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/80">
              Condor, desert tortoise, monarch. The conservation lab is in the
              public plan, not tucked behind a staff door. Specimens, ranges,
              and the spelling of things.
            </p>
            <Link
              to="/exhibits"
              hash="the-lab"
              className="mt-8 inline-flex min-h-11 items-center border border-blush px-5 text-sm text-cream"
            >
              Open the lab
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold-ink">Find it</p>
          <h2 className="mt-3 font-display text-5xl text-ink md:text-6xl">
            Highway 111 at Mirage Cove Drive.
          </h2>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-muted">
            69934 Highway 111, Rancho Mirage. Right-in, right-out from the
            highway, with a bus drop-off in front of the building. Overflow
            parking for buses, special events, and groups comes in from Mirage
            Cove Drive.
          </p>
          <Link
            to="/visit"
            className="mt-6 inline-flex min-h-11 items-center text-sm text-ink underline decoration-gold underline-offset-4"
          >
            Hours, arrival, and a note you can keep
          </Link>
        </div>
      </section>
    </main>
  );
}
