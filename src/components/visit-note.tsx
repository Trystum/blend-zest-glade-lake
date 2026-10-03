import { useEffect, useState } from "react";

const PURPOSES = ["Look around", "Learn something", "Bring a class"] as const;
const SEASONS = ["Autumn", "Winter", "Spring", "Summer"] as const;

type Purpose = (typeof PURPOSES)[number];
type Season = (typeof SEASONS)[number];

type Note = {
  name: string;
  party: number;
  purpose: Purpose;
  season: Season;
  hope: string;
};

const STORAGE_KEY = "gwdm-visit-note";

const empty: Note = {
  name: "",
  party: 2,
  purpose: "Look around",
  season: "Winter",
  hope: "",
};

function readNote(): Note | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Note;
    if (!parsed || typeof parsed.party !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function VisitNote() {
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<Note | null>(null);
  const [draft, setDraft] = useState<Note>(empty);
  const [editing, setEditing] = useState(true);

  useEffect(() => {
    const existing = readNote();
    if (existing) {
      setSaved(existing);
      setDraft(existing);
      setEditing(false);
    }
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="min-h-80 border border-line bg-paper" aria-hidden="true" />;
  }

  function save() {
    const next: Note = {
      ...draft,
      name: draft.name.trim(),
      hope: draft.hope.trim(),
      party: Math.min(40, Math.max(1, draft.party)),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSaved(next);
    setDraft(next);
    setEditing(false);
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
    setSaved(null);
    setDraft(empty);
    setEditing(true);
  }

  if (saved && !editing) {
    return (
      <div className="border border-line bg-paper p-6 md:p-8">
        <p className="text-xs uppercase tracking-widest text-gold-ink">Saved on this device</p>
        <h3 className="mt-3 font-display text-4xl text-ink">
          {saved.name ? saved.name : "Your note"}
        </h3>
        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted">Party</dt>
            <dd className="mt-1 tabular-nums text-ink">{saved.party}</dd>
          </div>
          <div>
            <dt className="text-muted">Purpose</dt>
            <dd className="mt-1 text-ink">{saved.purpose}</dd>
          </div>
          <div>
            <dt className="text-muted">Season</dt>
            <dd className="mt-1 text-ink">{saved.season}</dd>
          </div>
        </dl>
        {saved.hope ? (
          <p className="mt-6 border-t border-line pt-6 font-display text-2xl leading-snug text-ink">
            {saved.hope}
          </p>
        ) : null}
        <p className="mt-6 text-sm text-muted">
          This stays in your browser. It is not a reservation, and it is not sent
          anywhere.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream"
            onClick={() => setEditing(true)}
          >
            Edit note
          </button>
          <button
            type="button"
            className="inline-flex min-h-11 items-center border border-line px-4 text-sm text-ink"
            onClick={clear}
          >
            Clear
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="border border-line bg-paper p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <div className="grid gap-6">
        <label className="block">
          <span className="text-xs uppercase tracking-widest text-gold-ink">Name</span>
          <input
            value={draft.name}
            onChange={(event) => setDraft({ ...draft, name: event.target.value })}
            maxLength={80}
            autoComplete="name"
            className="mt-2 w-full border border-line bg-cream px-3 py-3 text-ink"
            placeholder="Optional"
          />
        </label>

        <fieldset>
          <legend className="text-xs uppercase tracking-widest text-gold-ink">How many</legend>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center border border-line text-lg"
              aria-label="Fewer people"
              onClick={() =>
                setDraft((current) => ({ ...current, party: Math.max(1, current.party - 1) }))
              }
            >
              −
            </button>
            <span className="w-8 text-center text-lg tabular-nums">{draft.party}</span>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center border border-line text-lg"
              aria-label="More people"
              onClick={() =>
                setDraft((current) => ({
                  ...current,
                  party: Math.min(40, current.party + 1),
                }))
              }
            >
              +
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs uppercase tracking-widest text-gold-ink">Purpose</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {PURPOSES.map((purpose) => {
              const on = draft.purpose === purpose;
              return (
                <button
                  key={purpose}
                  type="button"
                  aria-pressed={on}
                  className={
                    on
                      ? "inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream"
                      : "inline-flex min-h-11 items-center border border-line px-4 text-sm text-ink"
                  }
                  onClick={() => setDraft({ ...draft, purpose })}
                >
                  {purpose}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs uppercase tracking-widest text-gold-ink">Season</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SEASONS.map((season) => {
              const on = draft.season === season;
              return (
                <button
                  key={season}
                  type="button"
                  aria-pressed={on}
                  className={
                    on
                      ? "inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream"
                      : "inline-flex min-h-11 items-center border border-line px-4 text-sm text-ink"
                  }
                  onClick={() => setDraft({ ...draft, season })}
                >
                  {season}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-muted">
            October through April is when the valley is easiest.
          </p>
        </fieldset>

        <label className="block">
          <span className="text-xs uppercase tracking-widest text-gold-ink">
            What you want to stand in front of
          </span>
          <textarea
            value={draft.hope}
            onChange={(event) => setDraft({ ...draft, hope: event.target.value })}
            maxLength={180}
            rows={3}
            className="mt-2 w-full resize-none border border-line bg-cream px-3 py-3 text-ink"
            placeholder="The reef. The bighorn. The lab."
          />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center bg-forest px-5 text-sm text-cream hover:bg-deep"
        >
          Save note
        </button>
        {saved ? (
          <button
            type="button"
            className="inline-flex min-h-11 items-center text-sm text-muted underline decoration-gold underline-offset-4"
            onClick={() => {
              setDraft(saved);
              setEditing(false);
            }}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
