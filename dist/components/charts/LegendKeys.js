import { cn as e } from "../../lib/cn.js";
import { useId as t, useRef as n } from "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/charts/LegendKeys.tsx
function a({ legend: a, label: o, active: s = a.active, centered: c = !1 }) {
	let { mode: l, items: u, hidden: d, setHighlight: f } = a, p = n(null), m = t(), h = l === "highlight" ? "Click, tap or press Enter to pin or release the highlight." : l === "toggle" ? "Click, tap or press Enter to hide or show a ring." : "Click, tap or press Enter to hide or show. Double-click, double-tap or press Shift+Enter to isolate or restore.";
	return /* @__PURE__ */ i("div", {
		role: "group",
		"aria-label": o,
		"aria-describedby": m,
		className: e("relative z-0 flex flex-wrap items-center gap-y-1.5", c ? "justify-center gap-x-4 text-xs" : "gap-x-3 text-2xs"),
		children: [
			/* @__PURE__ */ r("span", {
				className: "sr-only",
				id: m,
				children: h
			}),
			u.map(({ key: t, label: n, value: o, opacity: m }, g) => {
				let _ = d.has(t), v = u[g].color;
				return /* @__PURE__ */ i("button", {
					ref: g === 0 ? p : void 0,
					type: "button",
					title: h,
					className: e("flex cursor-pointer items-center transition-opacity duration-[100ms]", c ? "gap-1.5" : "gap-1", _ ? "text-text-tertiary" : "text-text-secondary", s !== void 0 && s !== t && !_ && "opacity-50"),
					style: {
						touchAction: "manipulation",
						minHeight: 24
					},
					"aria-pressed": l === "highlight" ? a.pinned === t : !_,
					onPointerEnter: (e) => {
						e.pointerType !== "touch" && f(t);
					},
					onPointerLeave: () => f(null),
					onFocus: () => f(t),
					onBlur: () => f(null),
					onKeyDown: (e) => {
						e.key === "Enter" && e.shiftKey && l === "isolate" && (e.preventDefault(), a.activate(t, e));
					},
					onClick: (e) => a.activate(t, e),
					children: [
						/* @__PURE__ */ r("span", {
							"aria-hidden": "true",
							className: e("h-2 w-2", c ? "rounded-full" : "rounded-sm"),
							style: {
								backgroundColor: _ ? "transparent" : v,
								border: _ ? "1px solid " + v : void 0,
								opacity: m
							}
						}),
						n,
						o !== void 0 && /* @__PURE__ */ r("span", {
							className: e("font-semibold", !_ && "text-text-primary"),
							children: o
						})
					]
				}, t);
			}),
			a.filtered && /* @__PURE__ */ r("button", {
				type: "button",
				className: "cursor-pointer font-medium text-text-primary",
				onClick: (e) => {
					e.detail === 0 && p.current?.focus(), a.showAll();
				},
				children: "Show all"
			})
		]
	});
}
//#endregion
export { a as LegendKeys };
