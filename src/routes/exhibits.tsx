import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ExhibitFilm } from "@/components/exhibit-film";
import { exhibits, type Exhibit } from "@/lib/content";

export const Route = createFileRoute("/exhibits")({
  head: () => ({
    meta: [{ title: "Exhibits — Global Wildlife Discovery Museum" }],
  }),
  component: ExhibitsPage,
});

function ExhibitsPage() {
  const [activeId, setActiveId] = useState(exhibits[0].id);
  const [creature, setCreature] = useState(exhibits[0].life[0].name);
  const active = exhibits.find((item) => item.id === activeId) ?? exhibits[0];
  const chosen =
    active.life.find((item) => item.name === creature) ?? active.life[0];

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    const match = exhibits.find((item) => item.id === id);
    if (!match) return;
    setActiveId(match.id);
    setCreature(match.life[0].name);
  }, []);

  function chooseExhibit(exhibit: Exhibit) {
    setActiveId(exhibit.id);
    setCreature(exhibit.life[0].name);
    window.history.replaceState(null, "", `#${exhibit.id}`);
  }

  return (
    <main>
      <header className="mx-auto max-w-6xl px-6 pb-8 pt-14 md:pt-20">
        <p className="text-xs uppercase tracking-widest text-gold-ink">Exhibits</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl text-ink md:text-6xl">
          Choose a life. The room it belongs to opens.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          Nothing is installed yet. The plan calls for interactive exhibits,
          virtual habitats, conservation labs, and live educational events.
          Display areas show animals, birds, reptiles, flora, and fauna in
          their natural environment. This field guide is five rooms from that
          plan: deserts, grass, water, forest, and a lab.
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {exhibits.map((exhibit) => {
            const on = exhibit.id === active.id;
            return (
              <section key={exhibit.id} id={exhibit.id} className="scroll-mt-28 border-t border-line py-4">
                <button
                  type="button"
                  className="flex w-full items-baseline justify-between gap-4 text-left"
                  aria-expanded={on}
                  onClick={() => chooseExhibit(exhibit)}
                >
                  <span className="font-display text-3xl text-ink">{exhibit.title}</span>
                  <span className="text-xs uppercase tracking-widest text-gold-ink">
                    {exhibit.index}
                  </span>
                </button>
                {on ? (
                  <ul className="mt-3 flex flex-col">
                    {exhibit.life.map((life) => {
                      const pressed = life.name === chosen.name;
                      return (
                        <li key={life.name}>
                          <button
                            type="button"
                            aria-pressed={pressed}
                            className={
                              pressed
                                ? "flex min-h-11 w-full items-center bg-forest px-3 text-left text-sm text-cream"
                                : "flex min-h-11 w-full items-center px-3 text-left text-sm text-ink hover:bg-paper"
                            }
                            onClick={() => setCreature(life.name)}
                          >
                            {life.name}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </section>
            );
          })}
        </div>

        <article className="lg:sticky lg:top-28 lg:col-span-8 lg:self-start">
          <ExhibitFilm key={active.id} poster={active.image} alt={active.alt} />
          <p className="mt-4 text-xs uppercase tracking-widest text-gold-ink">
            {active.realm}
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink md:text-5xl">{chosen.name}</h2>
          <p className="mt-3 max-w-xl font-display text-2xl leading-snug text-ink">
            {chosen.note}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{active.body}</p>
        </article>
      </div>
    </main>
  );
}
