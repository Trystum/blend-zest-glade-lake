import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/early-access")({
  head: () => ({
    meta: [{ title: "Be Part of the Opening — Global Wildlife Discovery Museum" }],
  }),
  component: EarlyAccessPage,
});

function EarlyAccessPage() {
  return (
    <main>
      <header className="mx-auto max-w-6xl px-6 pb-10 pt-14 md:pt-20">
        <p className="text-xs uppercase tracking-widest text-gold-ink">Early access</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl text-ink md:text-6xl">
          Be part of the opening.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          The Global Wildlife Discovery Museum is coming to Rancho Mirage. Join the founding circle for first look, priority access, and a place in the story of the collection.
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 md:grid-cols-12">
        <div className="md:col-span-7 space-y-6 text-sm leading-relaxed text-ink md:text-base">
          <p>
            A private collection of roughly 10,000 taxidermy specimens — no live animals — will fill the galleries at 69934 Highway 111, on the site of the former Chart House. The Robert S. Howard Foundation is bringing it to the Coachella Valley.
          </p>
          <p>
            Anticipated opening around 2027–2028. Interactive exhibits, virtual habitats, conservation labs, and educational events. The building sits into the rock outcrop that was already there.
          </p>
          <p>
            Early access members receive updates, invitation to preview events, and founding recognition when the doors open.
          </p>
        </div>

        <aside className="md:col-span-5">
          <div className="border border-line bg-paper p-6">
            <h2 className="font-display text-3xl text-ink">Request early access</h2>
            <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gold-ink">Name</label>
                <input id="name" type="text" className="mt-1 w-full border-b border-line bg-transparent py-2 text-sm outline-none focus:border-forest" />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gold-ink">Email</label>
                <input id="email" type="email" className="mt-1 w-full border-b border-line bg-transparent py-2 text-sm outline-none focus:border-forest" />
              </div>
              <button type="submit" className="mt-4 inline-flex min-h-11 items-center bg-forest px-5 text-sm text-cream hover:bg-deep">
                Join the list
              </button>
            </form>
            <p className="mt-4 text-xs text-muted">We’ll only write with news about the museum. No third parties.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
