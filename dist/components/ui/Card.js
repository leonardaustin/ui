import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { toneClasses as i } from "../../lib/tones.js";
import { useControlSize as a } from "../../providers/ControlSizeContext.js";
import { SurfaceContext as o, useSurface as s } from "../../providers/SurfaceContext.js";
import { Badge as c } from "./Badge.js";
import { ActionButtons as l } from "./ActionButton.js";
import { RadioPill as u } from "./RadioPill.js";
import { HeadingLevelContext as d, useHeadingLevel as f } from "../../providers/HeadingLevelContext.js";
import { FormActions as p } from "./FormActions.js";
import { LoadingSpinner as m } from "./LoadingSpinner.js";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
//#region src/components/ui/Card.tsx
function _(_) {
	r("Card", _.className);
	let v = a(), y = s(), b = Math.min(6, Math.max(1, f()) + 1), { title: x, titleRef: S, description: C, count: w, status: T, icon: E, centered: D, centerBody: O, actions: k, view: A, legend: j, footer: M, pattern: N, translucent: P, loading: F, children: I, className: L, ...R } = _;
	n(typeof x == "string" && !!x.trim(), "Card:title", "[ui/Card] Supply a non-empty title (C1). See RULEBOOK.md#c1."), t("Card", "icon", E, "C1"), n(y !== "card", "Card:nested", "[ui/Card] Avoid nesting Cards (C2). See RULEBOOK.md#c2.");
	let z = [
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6"
	][b - 1], B = /* @__PURE__ */ g(z, {
		ref: S,
		tabIndex: S ? -1 : void 0,
		className: e("text-text-primary flex items-center text-sm font-semibold", D ? "flex-col gap-4" : "gap-2", !D && !T && "flex-1"),
		children: [E && /* @__PURE__ */ h(E, {
			"aria-hidden": "true",
			className: D ? "text-accent-fg h-12 w-12" : "h-4 w-4 shrink-0"
		}), x]
	});
	return /* @__PURE__ */ h(d, {
		value: b,
		children: /* @__PURE__ */ h("div", {
			...R,
			className: e("ui-glass border-border overflow-hidden rounded-md border", P ? "ui-card-translucent" : "bg-bg-card", L),
			children: /* @__PURE__ */ g(o, {
				value: "card",
				children: [
					/* @__PURE__ */ g("div", {
						"data-control-size": v,
						className: D ? "mt-8 flex flex-col items-center gap-4 px-4 pt-2 text-center" : "ui-bar border-border flex flex-wrap items-center gap-2 border-b px-3 py-2.5",
						children: [
							T ? /* @__PURE__ */ g("div", {
								className: e("flex items-center gap-2", D ? "flex-col" : "flex-1"),
								children: [B, /* @__PURE__ */ h(c, {
									tone: T.tone,
									children: T.label
								})]
							}) : B,
							w !== void 0 && /* @__PURE__ */ h("span", {
								className: "text-text-tertiary text-xs tabular-nums",
								children: w
							}),
							A && /* @__PURE__ */ h(u, {
								"aria-label": x,
								...A
							}),
							k && /* @__PURE__ */ h(l, { actions: k }),
							C && /* @__PURE__ */ h("p", {
								className: e("text-text-secondary w-full text-xs", D && "max-w-md"),
								children: C
							}),
							j?.map(({ label: t, tone: n }) => /* @__PURE__ */ g("span", {
								className: "text-text-secondary flex items-center gap-1 text-xs",
								children: [/* @__PURE__ */ h("span", { className: e("h-2 w-2 rounded-full", i(n).dot) }), t]
							}, t))
						]
					}),
					/* @__PURE__ */ h("div", {
						className: e("ui-surface-body flex flex-col gap-3 p-3", O && "items-center", D && "mb-6 items-center pt-4 text-center", N === "dots" && "ui-dot-grid"),
						children: F ? /* @__PURE__ */ h(m, {
							size: "inline",
							label: `Loading ${x}`
						}) : I
					}),
					M && /* @__PURE__ */ h("div", {
						"data-control-size": v,
						className: "ui-bar border-border bg-bg-primary/50 flex flex-col justify-center border-t px-3 py-2.5",
						children: /* @__PURE__ */ h(p, {
							actions: M,
							resetOnCancel: !0
						})
					})
				]
			})
		})
	});
}
//#endregion
export { _ as Card };
