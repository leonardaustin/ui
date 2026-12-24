import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { useId as n, useRef as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/charts/LegendKeys.tsx
function o({ legend: o, label: s, active: c = o.active, centered: l = !1 }) {
	let { mode: u, items: d, hidden: f, setHighlight: p } = o, m = t() === "comfortable", h = r(null), g = n(), _ = u === "highlight" ? "Click, tap or press Enter to pin or release the highlight." : u === "toggle" ? "Click, tap or press Enter to hide or show a ring." : "Click, tap or press Enter to hide or show. Double-click, double-tap or press Shift+Enter to isolate or restore.";
	return /* @__PURE__ */ a("div", {
		role: "group",
		"aria-label": s,
		"aria-describedby": g,
		className: e("relative z-0 flex flex-wrap items-center gap-y-1.5", l ? "justify-center gap-x-4 text-xs" : "gap-x-3 text-2xs"),
		children: [
			/* @__PURE__ */ i("span", {
				className: "sr-only",
				id: g,
				children: _
			}),
			d.map(({ key: t, label: n, value: r, opacity: s }, g) => {
				let v = f.has(t), y = d[g].color;
				return /* @__PURE__ */ a("button", {
					ref: g === 0 ? h : void 0,
					type: "button",
					title: _,
					className: e("flex cursor-pointer items-center transition-opacity duration-[100ms]", m && "ui-touch-target", l ? "gap-1.5" : "gap-1", v ? "text-text-tertiary" : "text-text-secondary", c !== void 0 && c !== t && !v && "opacity-50"),
					style: {
						touchAction: "manipulation",
						minHeight: m ? void 0 : 24
					},
					"aria-pressed": u === "highlight" ? o.pinned === t : !v,
					onPointerEnter: (e) => {
						e.pointerType !== "touch" && p(t);
					},
					onPointerLeave: () => p(null),
					onFocus: () => p(t),
					onBlur: () => p(null),
					onKeyDown: (e) => {
						e.key === "Enter" && e.shiftKey && u === "isolate" && (e.preventDefault(), o.activate(t, e));
					},
					onClick: (e) => o.activate(t, e),
					children: [
						/* @__PURE__ */ i("span", {
							"aria-hidden": "true",
							className: e("h-2 w-2", l ? "rounded-full" : "rounded-sm"),
							style: {
								backgroundColor: v ? "transparent" : y,
								border: v ? "1px solid " + y : void 0,
								opacity: s
							}
						}),
						n,
						r !== void 0 && /* @__PURE__ */ i("span", {
							className: e("font-semibold", !v && "text-text-primary"),
							children: r
						})
					]
				}, t);
			}),
			o.filtered && /* @__PURE__ */ i("button", {
				type: "button",
				className: e("cursor-pointer font-medium text-text-primary", m && "ui-touch-target"),
				onClick: (e) => {
					e.detail === 0 && h.current?.focus(), o.showAll();
				},
				children: "Show all"
			})
		]
	});
}
//#endregion
export { o as LegendKeys };
