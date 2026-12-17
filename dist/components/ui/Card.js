import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { toneClasses as r } from "../../lib/tones.js";
import { SurfaceContext as i, useSurface as a } from "../../providers/SurfaceContext.js";
import { useControlSize as o } from "../../providers/ControlSizeContext.js";
import { ActionButtons as s } from "./ActionButton.js";
import { RadioPill as c } from "./RadioPill.js";
import { HeadingLevelContext as l, useHeadingLevel as u } from "../../providers/HeadingLevelContext.js";
import { FormActions as d } from "./FormActions.js";
import { LoadingSpinner as f } from "./LoadingSpinner.js";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/ui/Card.tsx
function h(h) {
	n("Card", h.className);
	let g = o(), _ = a(), v = Math.min(6, Math.max(1, u()) + 1), { title: y, titleRef: b, description: x, count: S, icon: C, actions: w, view: T, legend: E, footer: D, pattern: O, translucent: k, loading: A, children: j, className: M, ...N } = h;
	t(typeof y == "string" && !!y.trim(), "Card:title", "[ui/Card] Supply a non-empty title (C1). See RULEBOOK.md#c1."), t(_ !== "card", "Card:nested", "[ui/Card] Avoid nesting Cards (C2). See RULEBOOK.md#c2.");
	let P = [
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6"
	][v - 1];
	return /* @__PURE__ */ p(l, {
		value: v,
		children: /* @__PURE__ */ p("div", {
			...N,
			className: e("ui-glass border-border overflow-hidden rounded-md border", k ? "ui-card-translucent" : "bg-bg-card", M),
			children: /* @__PURE__ */ m(i, {
				value: "card",
				children: [
					/* @__PURE__ */ m("div", {
						"data-control-size": g,
						className: "ui-bar border-border flex flex-wrap items-center gap-2 border-b px-3 py-2.5",
						children: [
							/* @__PURE__ */ m(P, {
								ref: b,
								tabIndex: b ? -1 : void 0,
								className: "text-text-primary flex flex-1 items-center gap-2 text-sm font-semibold",
								children: [C && /* @__PURE__ */ p(C, {
									"aria-hidden": "true",
									className: "h-4 w-4"
								}), y]
							}),
							S !== void 0 && /* @__PURE__ */ p("span", {
								className: "text-text-tertiary text-xs tabular-nums",
								children: S
							}),
							T && /* @__PURE__ */ p(c, {
								"aria-label": y,
								...T
							}),
							w && /* @__PURE__ */ p(s, { actions: w }),
							x && /* @__PURE__ */ p("p", {
								className: "text-text-secondary w-full text-xs",
								children: x
							}),
							E?.map(({ label: t, tone: n }) => /* @__PURE__ */ m("span", {
								className: "text-text-secondary flex items-center gap-1 text-xs",
								children: [/* @__PURE__ */ p("span", { className: e("h-2 w-2 rounded-full", r(n).dot) }), t]
							}, t))
						]
					}),
					/* @__PURE__ */ p("div", {
						className: e("ui-surface-body flex flex-col gap-3 p-3", O === "dots" && "ui-dot-grid"),
						children: A ? /* @__PURE__ */ p(f, {
							size: "inline",
							label: `Loading ${y}`
						}) : j
					}),
					D && /* @__PURE__ */ p("div", {
						"data-control-size": g,
						className: "ui-bar border-border bg-bg-primary/50 flex flex-col justify-center border-t px-3 py-2.5",
						children: /* @__PURE__ */ p(d, {
							actions: D,
							resetOnCancel: !0
						})
					})
				]
			})
		})
	});
}
//#endregion
export { h as Card };
