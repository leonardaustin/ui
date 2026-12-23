import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { PageRegistration as i } from "../../providers/PageRegistration.js";
import { Anchor as a } from "../../providers/LinkProvider.js";
import { coverBackground as o } from "../../lib/cover.js";
import { Children as s, createContext as c, useContext as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/ui/Tile.tsx
var p = c("cards"), m = {
	cards: "h-36",
	compact: "h-20",
	list: "w-28 h-24 rounded-md shrink-0",
	moodboard: "ui-tile-cover aspect-video"
};
function h({ layout: t, children: n, className: i, ...a }) {
	r("TileGroup", i);
	let o = e(t === "moodboard" && "mb-4 break-inside-avoid", t === "list" && "border-border border-b last:border-b-0");
	return /* @__PURE__ */ d(p, {
		value: t,
		children: /* @__PURE__ */ d("ul", {
			...a,
			className: e(t === "moodboard" && "ui-moodboard columns-1 gap-4 sm:columns-2 lg:columns-4", t === "cards" && "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4", t === "compact" && "grid grid-cols-1 gap-3 sm:grid-cols-3", i),
			children: s.map(n, (e) => e != null && /* @__PURE__ */ d("li", {
				className: o,
				children: e
			}))
		})
	});
}
var g = {
	register: () => void 0,
	hasPage: !0,
	breadcrumbs: !0
};
function _({ title: s, icon: c, iconPosition: h, description: _, cover: v, footer: y, preview: b, media: x, selected: S, className: C, ...w }) {
	r("Tile", C), t("Tile", "icon", c, "C3"), n(typeof s == "string" && !!s.trim() && typeof w.href == "string" != (typeof w.onClick == "function") && (!w.renderLink || w.href !== void 0), "Tile:target", "[ui/Tile] Supply a title and either href or onClick (C3). See RULEBOOK.md#c3.");
	let T = "var(--tile-preview-height, 7rem)", E = l(p), D = E === "list", O = E === "compact", k = h === "top", A = w.href !== void 0 && y != null ? "div" : "span", j = /* @__PURE__ */ f(u, { children: [
		v && /* @__PURE__ */ d("span", {
			"aria-hidden": "true",
			style: { background: o(v) },
			className: e("block", m[E])
		}),
		b != null && /* @__PURE__ */ d("span", {
			className: "block",
			style: { height: T }
		}),
		/* @__PURE__ */ f(A, {
			className: e("flex flex-col", D ? "min-w-0 gap-1" : O ? "gap-1 p-2.5" : "gap-2 p-3", k && "gap-0.5", k && E === "cards" && "p-4"),
			children: [
				k ? /* @__PURE__ */ f("span", {
					className: "mb-1.5 flex items-start justify-between gap-2",
					children: [c && /* @__PURE__ */ d(c, {
						"aria-hidden": "true",
						className: e("h-6 w-6 shrink-0", S ? "text-accent-fg" : "text-text-secondary")
					}), x]
				}) : x,
				/* @__PURE__ */ f("span", {
					className: e("text-text-primary flex items-center gap-2 font-semibold", O || k ? "text-xs" : "text-sm", v && "leading-snug group-hover:underline"),
					children: [!k && c && /* @__PURE__ */ d(c, {
						"aria-hidden": "true",
						className: "h-4 w-4 shrink-0"
					}), s]
				}),
				_ && /* @__PURE__ */ d("span", {
					className: e("text-text-secondary", O || k ? "text-2xs" : v ? "text-body" : "text-xs", D && "truncate", v && !D && !O && "line-clamp-2"),
					children: _
				}),
				y
			]
		})
	] }), M = e("focus-visible:outline-accent w-full cursor-pointer overflow-hidden text-left transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-2", D ? "flex gap-3 py-3 hover:bg-bg-hover" : "ui-glass bg-bg-card block rounded-md border", v && "group", S ? "border-accent" : "border-border hover:border-border-strong", (b != null || v && !D && E !== "moodboard") && "h-full", C), N = w.href === void 0 ? /* @__PURE__ */ d("button", {
		...w,
		type: "button",
		"aria-pressed": S ?? w["aria-pressed"],
		className: M,
		children: j
	}) : /* @__PURE__ */ d(a, {
		...w,
		"aria-current": S ? "page" : w["aria-current"],
		className: M,
		children: j
	});
	return b == null ? N : /* @__PURE__ */ f("div", {
		className: "relative min-w-0",
		children: [N, /* @__PURE__ */ d("div", {
			inert: !0,
			"aria-hidden": "true",
			className: "bg-bg-primary border-border pointer-events-none absolute flex items-center justify-center overflow-hidden border-b",
			style: {
				height: T,
				inset: "1px 1px auto",
				borderRadius: "var(--ui-radius-md) var(--ui-radius-md) 0 0"
			},
			children: /* @__PURE__ */ d(i, {
				value: g,
				children: b
			})
		})]
	});
}
//#endregion
export { _ as Tile, h as TileGroup };
