import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { toneClasses as i } from "../../lib/tones.js";
import { useControlSize as a } from "../../providers/ControlSizeContext.js";
import { SurfaceContext as o, useSurface as s } from "../../providers/SurfaceContext.js";
import { ActionButtons as c } from "./ActionButton.js";
import { RadioPill as l } from "./RadioPill.js";
import { HeadingLevelContext as u, useHeadingLevel as d } from "../../providers/HeadingLevelContext.js";
import { FormActions as f } from "./FormActions.js";
import { LoadingSpinner as p } from "./LoadingSpinner.js";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
//#region src/components/ui/Card.tsx
function g(g) {
	r("Card", g.className);
	let _ = a(), v = s(), y = Math.min(6, Math.max(1, d()) + 1), { title: b, titleRef: x, description: S, count: C, icon: w, centered: T, centerBody: E, actions: D, view: O, legend: k, footer: A, pattern: j, translucent: M, loading: N, children: P, className: F, ...I } = g;
	n(typeof b == "string" && !!b.trim(), "Card:title", "[ui/Card] Supply a non-empty title (C1). See RULEBOOK.md#c1."), t("Card", "icon", w, "C1"), n(v !== "card", "Card:nested", "[ui/Card] Avoid nesting Cards (C2). See RULEBOOK.md#c2.");
	let L = [
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6"
	][y - 1];
	return /* @__PURE__ */ m(u, {
		value: y,
		children: /* @__PURE__ */ m("div", {
			...I,
			className: e("ui-glass border-border overflow-hidden rounded-md border", M ? "ui-card-translucent" : "bg-bg-card", F),
			children: /* @__PURE__ */ h(o, {
				value: "card",
				children: [
					/* @__PURE__ */ h("div", {
						"data-control-size": _,
						className: T ? "mt-8 flex flex-col items-center gap-4 px-4 pt-2 text-center" : "ui-bar border-border flex flex-wrap items-center gap-2 border-b px-3 py-2.5",
						children: [
							/* @__PURE__ */ h(L, {
								ref: x,
								tabIndex: x ? -1 : void 0,
								className: e("text-text-primary flex items-center text-sm font-semibold", T ? "flex-col gap-4" : "flex-1 gap-2"),
								children: [w && /* @__PURE__ */ m(w, {
									"aria-hidden": "true",
									className: T ? "text-accent-fg h-12 w-12" : "h-4 w-4 shrink-0"
								}), b]
							}),
							C !== void 0 && /* @__PURE__ */ m("span", {
								className: "text-text-tertiary text-xs tabular-nums",
								children: C
							}),
							O && /* @__PURE__ */ m(l, {
								"aria-label": b,
								...O
							}),
							D && /* @__PURE__ */ m(c, { actions: D }),
							S && /* @__PURE__ */ m("p", {
								className: e("text-text-secondary w-full text-xs", T && "max-w-md"),
								children: S
							}),
							k?.map(({ label: t, tone: n }) => /* @__PURE__ */ h("span", {
								className: "text-text-secondary flex items-center gap-1 text-xs",
								children: [/* @__PURE__ */ m("span", { className: e("h-2 w-2 rounded-full", i(n).dot) }), t]
							}, t))
						]
					}),
					/* @__PURE__ */ m("div", {
						className: e("ui-surface-body flex flex-col gap-3 p-3", E && "items-center", T && "mb-6 items-center pt-4 text-center", j === "dots" && "ui-dot-grid"),
						children: N ? /* @__PURE__ */ m(p, {
							size: "inline",
							label: `Loading ${b}`
						}) : P
					}),
					A && /* @__PURE__ */ m("div", {
						"data-control-size": _,
						className: "ui-bar border-border bg-bg-primary/50 flex flex-col justify-center border-t px-3 py-2.5",
						children: /* @__PURE__ */ m(f, {
							actions: A,
							resetOnCancel: !0
						})
					})
				]
			})
		})
	});
}
//#endregion
export { g as Card };
