import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/visit-D9ycyLZr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PURPOSES = [
	"Look around",
	"Learn something",
	"Bring a class"
];
var SEASONS = [
	"Autumn",
	"Winter",
	"Spring",
	"Summer"
];
var STORAGE_KEY = "gwdm-visit-note";
var empty = {
	name: "",
	party: 2,
	purpose: "Look around",
	season: "Winter",
	hope: ""
};
function readNote() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed.party !== "number") return null;
		return parsed;
	} catch {
		return null;
	}
}
function VisitNote() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [saved, setSaved] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(empty);
	const [editing, setEditing] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const existing = readNote();
		if (existing) {
			setSaved(existing);
			setDraft(existing);
			setEditing(false);
		}
		setReady(true);
	}, []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-80 border border-line bg-paper",
		"aria-hidden": "true"
	});
	function save() {
		const next = {
			...draft,
			name: draft.name.trim(),
			hope: draft.hope.trim(),
			party: Math.min(40, Math.max(1, draft.party))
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
	if (saved && !editing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border border-line bg-paper p-6 md:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-widest text-gold-ink",
				children: "Saved on this device"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 font-display text-4xl text-ink",
				children: saved.name ? saved.name : "Your note"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid gap-4 text-sm sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Party"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 tabular-nums text-ink",
						children: saved.party
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Purpose"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-ink",
						children: saved.purpose
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "Season"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-ink",
						children: saved.season
					})] })
				]
			}),
			saved.hope ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 border-t border-line pt-6 font-display text-2xl leading-snug text-ink",
				children: saved.hope
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				children: "This stays in your browser. It is not a reservation, and it is not sent anywhere."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream",
					onClick: () => setEditing(true),
					children: "Edit note"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex min-h-11 items-center border border-line px-4 text-sm text-ink",
					onClick: clear,
					children: "Clear"
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "border border-line bg-paper p-6 md:p-8",
		onSubmit: (event) => {
			event.preventDefault();
			save();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-widest text-gold-ink",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.name,
						onChange: (event) => setDraft({
							...draft,
							name: event.target.value
						}),
						maxLength: 80,
						autoComplete: "name",
						className: "mt-2 w-full border border-line bg-cream px-3 py-3 text-ink",
						placeholder: "Optional"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-xs uppercase tracking-widest text-gold-ink",
					children: "How many"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex size-11 items-center justify-center border border-line text-lg",
							"aria-label": "Fewer people",
							onClick: () => setDraft((current) => ({
								...current,
								party: Math.max(1, current.party - 1)
							})),
							children: "−"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-8 text-center text-lg tabular-nums",
							children: draft.party
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex size-11 items-center justify-center border border-line text-lg",
							"aria-label": "More people",
							onClick: () => setDraft((current) => ({
								...current,
								party: Math.min(40, current.party + 1)
							})),
							children: "+"
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-xs uppercase tracking-widest text-gold-ink",
					children: "Purpose"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: PURPOSES.map((purpose) => {
						const on = draft.purpose === purpose;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": on,
							className: on ? "inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream" : "inline-flex min-h-11 items-center border border-line px-4 text-sm text-ink",
							onClick: () => setDraft({
								...draft,
								purpose
							}),
							children: purpose
						}, purpose);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-xs uppercase tracking-widest text-gold-ink",
						children: "Season"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: SEASONS.map((season) => {
							const on = draft.season === season;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": on,
								className: on ? "inline-flex min-h-11 items-center bg-forest px-4 text-sm text-cream" : "inline-flex min-h-11 items-center border border-line px-4 text-sm text-ink",
								onClick: () => setDraft({
									...draft,
									season
								}),
								children: season
							}, season);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "October through April is when the valley is easiest."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs uppercase tracking-widest text-gold-ink",
						children: "What you want to stand in front of"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: draft.hope,
						onChange: (event) => setDraft({
							...draft,
							hope: event.target.value
						}),
						maxLength: 180,
						rows: 3,
						className: "mt-2 w-full resize-none border border-line bg-cream px-3 py-3 text-ink",
						placeholder: "The reef. The bighorn. The lab."
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 flex flex-wrap items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "inline-flex min-h-11 items-center bg-forest px-5 text-sm text-cream hover:bg-deep",
				children: "Save note"
			}), saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "inline-flex min-h-11 items-center text-sm text-muted underline decoration-gold underline-offset-4",
				onClick: () => {
					setDraft(saved);
					setEditing(false);
				},
				children: "Cancel"
			}) : null]
		})]
	});
}
var MAP_QUERY = "69934 Highway 111, Rancho Mirage, CA 92270";
var MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`;
var DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;
function VisitPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto max-w-6xl px-6 pb-10 pt-14 md:pt-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-gold-ink",
					children: "Visit"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 max-w-3xl font-display text-5xl text-ink md:text-6xl",
					children: "The corner is real. The hours are not posted yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base",
					children: "Anticipated opening 2027. Until then, this page is how you arrive, and a note you can keep on this device for the day the doors do."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-10 px-6 pb-16 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "divide-y divide-line border-y border-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Address",
						detail: "69934 Highway 111, Rancho Mirage, California 92270"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Corner",
						detail: "Highway 111 and Mirage Cove Drive"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "From the highway",
						detail: "Right-in, right-out on Highway 111. A bus drop-off sits in front of the building."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Overflow",
						detail: "A separate lot off Mirage Cove Drive, for buses, special events, and groups. Sixteen spaces on the south parcel, about 480 feet back to the door."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Main lot",
						detail: "Eighty-nine spaces with the building."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Plaza",
						detail: "An outdoor plaza with a fountain."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Inside",
						detail: "A lobby, a coffee shop, a gift shop, offices, storage, and restrooms."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Hours",
						detail: "Not set. Tickets are not on sale."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "Map showing 69934 Highway 111, Rancho Mirage",
				src: MAP_SRC,
				className: "h-80 w-full border border-line",
				loading: "lazy",
				referrerPolicy: "no-referrer-when-downgrade"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: DIRECTIONS,
				target: "_blank",
				rel: "noreferrer",
				className: "mt-4 inline-flex min-h-11 items-center text-sm text-ink underline decoration-gold underline-offset-4",
				children: "Directions in Google Maps"
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "note",
			className: "scroll-mt-28 border-t border-line bg-paper/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest text-gold-ink",
							children: "A note"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-5xl text-ink",
							children: "For the day it opens."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted",
							children: "Party, season, and what you want to stand in front of. Saved in this browser only. Not a ticket and not a reservation."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisitNote, {})
				})]
			})
		})
	] });
}
function Fact({ term, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 py-4 sm:grid-cols-3 sm:gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs uppercase tracking-widest text-gold-ink",
			children: term
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-sm leading-relaxed text-ink sm:col-span-2",
			children: detail
		})]
	});
}
//#endregion
export { VisitPage as component };
