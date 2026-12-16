import { cn as e } from "../../lib/cn.js";
import { resolveChartColor as t } from "./chartUtils.js";
import { useId as n, useRef as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/charts/LegendKeys.tsx
function o({ legend: o, label: s, active: c = o.active, centered: l = !1 }) {
	let { mode: u, items: d, hidden: f, setHighlight: p } = o, m = r(null), h = n(), g = u === "highlight" ? "Click, tap or press Enter to pin or release the highlight." : u === "toggle" ? "Click, tap or press Enter to hide or show a ring." : "Click, tap or press Enter to hide or show. Double-click, double-tap or press Shift+Enter to isolate or restore.";
	return /* @__PURE__ */ a("div", {
		role: "group",
		"aria-label": s,
		"aria-describedby": h,
		className: e("relative z-0 flex flex-wrap items-center gap-y-1.5", l ? "justify-center gap-x-4 text-xs" : "gap-x-3 text-2xs"),
		children: [
			/* @__PURE__ */ i("span", {
				className: "sr-only",
				id: h,
				children: g
			}),
			d.map(({ key: n, label: r, value: s, color: d, opacity: h }, _) => {
				let v = f.has(n), y = t(d);
				return /* @__PURE__ */ a("button", {
					ref: _ === 0 ? m : void 0,
					type: "button",
					title: g,
					className: e("flex cursor-pointer items-center transition-opacity duration-[100ms]", l ? "gap-1.5" : "gap-1", v ? "text-text-tertiary" : "text-text-secondary", c !== void 0 && c !== n && !v && "opacity-50"),
					style: {
						touchAction: "manipulation",
						minHeight: 24
					},
					"aria-pressed": u === "highlight" ? o.pinned === n : !v,
					onPointerEnter: (e) => {
						e.pointerType !== "touch" && p(n);
					},
					onPointerLeave: () => p(null),
					onFocus: () => p(n),
					onBlur: () => p(null),
					onKeyDown: (e) => {
						e.key === "Enter" && e.shiftKey && u === "isolate" && (e.preventDefault(), o.activate(n, e));
					},
					onClick: (e) => o.activate(n, e),
					children: [
						/* @__PURE__ */ i("span", {
							"aria-hidden": "true",
							className: e("h-2 w-2", l ? "rounded-full" : "rounded-sm"),
							style: {
								backgroundColor: v ? "transparent" : y,
								border: v ? "1px solid " + y : void 0,
								opacity: h
							}
						}),
						r,
						s !== void 0 && /* @__PURE__ */ i("span", {
							className: e("font-semibold", !v && "text-text-primary"),
							children: s
						})
					]
				}, n);
			}),
			o.filtered && /* @__PURE__ */ i("button", {
				type: "button",
				className: "cursor-pointer font-medium text-text-primary",
				onClick: (e) => {
					e.detail === 0 && m.current?.focus(), o.showAll();
				},
				children: "Show all"
			})
		]
	});
}
//#endregion
export { o as LegendKeys };
