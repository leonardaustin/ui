import { cn as e } from "../../lib/cn.js";
import { toneClasses as t } from "../../lib/tones.js";
import { Text as n } from "../ui/Text.js";
import { Stack as r } from "../ui/Stack.js";
import { Inline as i } from "../ui/Inline.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/charts/WaterfallChart.tsx
function s({ items: s, duration: c, formatDuration: l, selectedId: u, onSelect: d, label: f }) {
	let p = c > 0 ? 100 / c : 0;
	return /* @__PURE__ */ o("div", {
		className: "ui-waterfall",
		role: "group",
		"aria-label": f,
		children: [/* @__PURE__ */ o("div", {
			className: "ui-waterfall-row",
			children: [
				/* @__PURE__ */ a(n, {
					tone: "secondary",
					children: f
				}),
				/* @__PURE__ */ a(n, {
					tone: "muted",
					children: l(0)
				}),
				/* @__PURE__ */ a(n, {
					tone: "muted",
					children: l(c)
				})
			]
		}), s.map((s) => {
			let c = s.id === u, f = t(s.tone ?? (s.error ? "red" : "accent")), m = s.selectable === !1 ? "div" : "button";
			return /* @__PURE__ */ o(m, {
				type: m === "button" ? "button" : void 0,
				className: "ui-waterfall-row",
				"aria-pressed": m === "button" ? c : void 0,
				onClick: m === "button" ? () => d(c ? void 0 : s.id) : void 0,
				children: [
					/* @__PURE__ */ o(r, {
						as: "span",
						className: "min-w-0",
						children: [/* @__PURE__ */ o(i, {
							as: "span",
							gap: 1.5,
							align: "center",
							className: f.text,
							children: [s.icon, /* @__PURE__ */ a(n, {
								wrap: "truncate",
								title: s.label,
								children: s.label
							})]
						}), s.description && /* @__PURE__ */ a(n, {
							tone: "muted",
							size: "2xs",
							wrap: "truncate",
							children: s.description
						})]
					}),
					/* @__PURE__ */ a("span", {
						className: "ui-waterfall-track",
						"data-bar-style": s.barStyle,
						children: s.barStyle !== "none" && /* @__PURE__ */ a("span", {
							className: e(f.dot, s.barStyle === "active" && "animate-pulse-subtle"),
							"data-striped": s.barStyle === "striped" || void 0,
							style: {
								marginInlineStart: s.offset * p + "%",
								width: s.duration * p + "%"
							}
						})
					}),
					/* @__PURE__ */ a(n, {
						tone: s.error ? "danger" : "secondary",
						children: s.statusLabel ?? (s.error ? "Error · " : "") + l(s.duration)
					})
				]
			}, s.id);
		})]
	});
}
//#endregion
export { s as WaterfallChart };
