import { i as __toESM } from "../_runtime.mjs";
import { t as exhibits } from "./content-1lLKdmDl.mjs";
import { J as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ExhibitFilm } from "./exhibit-film-D3ltxvhl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exhibits-DNaA60H9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ExhibitsPage() {
	const [activeId, setActiveId] = (0, import_react.useState)(exhibits[0].id);
	const [creature, setCreature] = (0, import_react.useState)(exhibits[0].life[0].name);
	const active = exhibits.find((item) => item.id === activeId) ?? exhibits[0];
	const chosen = active.life.find((item) => item.name === creature) ?? active.life[0];
	(0, import_react.useEffect)(() => {
		const id = window.location.hash.replace("#", "");
		const match = exhibits.find((item) => item.id === id);
		if (!match) return;
		setActiveId(match.id);
		setCreature(match.life[0].name);
	}, []);
	function chooseExhibit(exhibit) {
		setActiveId(exhibit.id);
		setCreature(exhibit.life[0].name);
		window.history.replaceState(null, "", `#${exhibit.id}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mx-auto max-w-6xl px-6 pb-8 pt-14 md:pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-widest text-gold-ink",
				children: "Exhibits"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-3xl font-display text-5xl text-ink md:text-6xl",
				children: "Choose a life. The room it belongs to opens."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base",
				children: "Nothing is installed yet. The plan calls for interactive exhibits, virtual habitats, conservation labs, and live educational events. Display areas show animals, birds, reptiles, flora, and fauna in their natural environment. This field guide is five rooms from that plan: deserts, grass, water, forest, and a lab."
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:col-span-4",
			children: exhibits.map((exhibit) => {
				const on = exhibit.id === active.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: exhibit.id,
					className: "scroll-mt-28 border-t border-line py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex w-full items-baseline justify-between gap-4 text-left",
						"aria-expanded": on,
						onClick: () => chooseExhibit(exhibit),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-3xl text-ink",
							children: exhibit.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs uppercase tracking-widest text-gold-ink",
							children: exhibit.index
						})]
					}), on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-col",
						children: exhibit.life.map((life) => {
							const pressed = life.name === chosen.name;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": pressed,
								className: pressed ? "flex min-h-11 w-full items-center bg-forest px-3 text-left text-sm text-cream" : "flex min-h-11 w-full items-center px-3 text-left text-sm text-ink hover:bg-paper",
								onClick: () => setCreature(life.name),
								children: life.name
							}) }, life.name);
						})
					}) : null]
				}, exhibit.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "lg:sticky lg:top-28 lg:col-span-8 lg:self-start",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExhibitFilm, {
					poster: active.image,
					alt: active.alt
				}, active.id),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs uppercase tracking-widest text-gold-ink",
					children: active.realm
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-4xl text-ink md:text-5xl",
					children: chosen.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-xl font-display text-2xl leading-snug text-ink",
					children: chosen.note
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-sm leading-relaxed text-muted",
					children: active.body
				})
			]
		})]
	})] });
}
//#endregion
export { ExhibitsPage as component };
