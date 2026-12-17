import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/Tile.tsx
function o({ title: o, description: s, media: c, selected: l, className: u, ...d }) {
	n("Tile", u), t(typeof o == "string" && !!o.trim() && typeof d.href == "string" != (typeof d.onClick == "function") && (!d.renderLink || d.href !== void 0), "Tile:target", "[ui/Tile] Supply a title and either href or onClick (C3). See RULEBOOK.md#c3.");
	let f = /* @__PURE__ */ a("span", {
		className: "flex flex-col gap-2 p-3",
		children: [
			c,
			/* @__PURE__ */ i("span", {
				className: "text-text-primary text-sm font-semibold",
				children: o
			}),
			s && /* @__PURE__ */ i("span", {
				className: "text-text-secondary text-xs",
				children: s
			})
		]
	}), p = e("ui-glass bg-bg-card focus-visible:outline-accent block w-full cursor-pointer overflow-hidden rounded-md border text-left transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-2", l ? "border-accent" : "border-border hover:border-border-strong", u);
	return d.href === void 0 ? /* @__PURE__ */ i("button", {
		...d,
		type: "button",
		"aria-pressed": l ?? d["aria-pressed"],
		className: p,
		children: f
	}) : /* @__PURE__ */ i(r, {
		...d,
		"aria-current": l ? "page" : d["aria-current"],
		className: p,
		children: f
	});
}
//#endregion
export { o as Tile };
