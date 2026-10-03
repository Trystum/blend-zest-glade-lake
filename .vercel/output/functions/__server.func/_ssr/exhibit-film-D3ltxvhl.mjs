import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exhibit-film-D3ltxvhl.js
var import_jsx_runtime = require_jsx_runtime();
function ExhibitFilm({ poster, alt }) {
	const src = poster.replace(/\.jpg$/, ".mp4");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		className: "aspect-photo w-full object-cover motion-reduce:hidden",
		autoPlay: true,
		muted: true,
		loop: true,
		playsInline: true,
		poster,
		"aria-label": alt,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
			src,
			type: "video/mp4"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: poster,
		alt,
		className: "aspect-photo hidden w-full object-cover motion-reduce:block"
	})] });
}
//#endregion
export { ExhibitFilm as t };
