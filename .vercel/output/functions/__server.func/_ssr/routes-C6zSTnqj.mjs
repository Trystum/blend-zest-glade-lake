import { n as facts, t as exhibits } from "./content-1lLKdmDl.mjs";
import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ExhibitFilm } from "./exhibit-film-D3ltxvhl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C6zSTnqj.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					className: "pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden",
					autoPlay: true,
					muted: true,
					loop: true,
					playsInline: true,
					poster: "/media/animals-still.jpg",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
						src: "/media/animals.mp4?v=5",
						type: "video/mp4"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/animals-still.jpg",
					alt: "",
					className: "pointer-events-none absolute inset-0 hidden h-full w-full object-cover motion-reduce:block"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-16 pt-14 text-center md:pt-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-gold-ink",
							children: "Rancho Mirage, California"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-8 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/logo.png?v=10",
								alt: "Global Wildlife Discovery Museum",
								className: "mx-auto w-full max-w-xl"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 max-w-xl font-display text-3xl leading-snug text-ink md:text-4xl",
							children: "A museum for the wildlife of the world, set into the rock above Highway 111."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-lg text-sm leading-relaxed text-muted md:text-base",
							children: "Galleries, conservation labs, a coffee shop, and a plaza with a fountain beneath the outcrop. The doors are not open. Anticipated opening 2027."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap items-center justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/exhibits",
								className: "inline-flex min-h-11 items-center bg-forest px-5 text-sm text-cream hover:bg-deep",
								children: "See the exhibits"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/visit",
								className: "inline-flex min-h-11 items-center border border-gold px-5 text-sm text-gold-ink",
								children: "Plan a visit"
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto flex max-w-6xl items-center px-6 py-10 md:py-14",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-forest" })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					className: "w-full motion-reduce:hidden",
					autoPlay: true,
					muted: true,
					loop: true,
					playsInline: true,
					poster: "/media/building.webp",
					"aria-label": "Architectural rendering of the museum: a copper roof over a glass entry, a fountain plaza, and the rock outcrop behind",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
						src: "/media/hero.mp4",
						type: "video/mp4"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/building.webp",
					alt: "Architectural rendering of the museum: a copper roof over a glass entry, a fountain plaza, and the rock outcrop behind",
					className: "hidden w-full motion-reduce:block"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "mt-3 flex flex-wrap items-baseline justify-between gap-3 text-xs uppercase tracking-widest text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The building" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Plaza, fountain, and the rock" })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto mt-4 max-w-6xl px-6",
			"aria-label": "Project facts",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid grid-cols-2 border-y border-line md:grid-cols-4",
				children: facts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-line px-2 py-8 sm:px-6 [&:nth-child(odd)]:border-r md:border-r md:last:border-r-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-display text-4xl tabular-nums text-ink md:text-5xl",
						children: fact.value
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-2 text-sm text-muted",
						children: fact.label
					})]
				}, fact.label))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-12 md:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-gold-ink",
					children: "The rooms"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-5xl text-ink md:text-6xl",
					children: "Five galleries, still ahead of the floor."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-base leading-relaxed text-muted md:col-span-6 md:col-start-7",
				children: "Interactive exhibits, virtual habitats, conservation labs, and live educational events. Display areas show animals, birds, reptiles, flora, and fauna in their natural environment. These films are studies of that life — not photographs of finished galleries."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-6xl gap-px bg-line px-6 pb-20 sm:grid-cols-2",
			"aria-label": "Gallery preview",
			children: exhibits.slice(0, 4).map((exhibit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/exhibits",
				hash: exhibit.id,
				className: "group bg-cream",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExhibitFilm, {
					poster: exhibit.image,
					alt: exhibit.alt
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-1 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs uppercase tracking-widest text-gold-ink",
							children: [
								exhibit.index,
								" · ",
								exhibit.realm
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 font-display text-4xl text-ink group-hover:text-forest",
							children: exhibit.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-md text-sm text-muted",
							children: exhibit.lede
						})
					]
				})]
			}, exhibit.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-deep text-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExhibitFilm, {
					poster: "/media/lab.jpg",
					alt: "Oak table, glass specimen cases, and a microscope in soft light"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-widest text-blush",
						children: "The lab"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-5xl",
						children: "A name is a kind of care."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-sm leading-relaxed text-cream/80",
						children: "Condor, desert tortoise, monarch. The conservation lab is in the public plan, not tucked behind a staff door. Specimens, ranges, and the spelling of things."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/exhibits",
						hash: "the-lab",
						className: "mt-8 inline-flex min-h-11 items-center border border-blush px-5 text-sm text-cream",
						children: "Open the lab"
					})
				] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2 md:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-widest text-gold-ink",
				children: "Find it"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-5xl text-ink md:text-6xl",
				children: "Highway 111 at Mirage Cove Drive."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: "69934 Highway 111, Rancho Mirage. Right-in, right-out from the highway, with a bus drop-off in front of the building. Overflow parking for buses, special events, and groups comes in from Mirage Cove Drive."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/visit",
				className: "mt-6 inline-flex min-h-11 items-center text-sm text-ink underline decoration-gold underline-offset-4",
				children: "Hours, arrival, and a note you can keep"
			})] })]
		})
	] });
}
//#endregion
export { Home as component };
