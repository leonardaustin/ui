import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { toneClasses as i } from "../../lib/tones.js";
import { useControlSize as a } from "../../providers/ControlSizeContext.js";
import { SurfaceContext as o, useSurface as s } from "../../providers/SurfaceContext.js";
import { RadioPill as c } from "./RadioPill.js";
import { Badge as l } from "./Badge.js";
import { ActionButtons as u } from "./ActionButton.js";
import { HeadingLevelContext as d, useHeadingLevel as f } from "../../providers/HeadingLevelContext.js";
import { FormActions as p } from "./FormActions.js";
import { LoadingSpinner as m } from "./LoadingSpinner.js";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
//#region src/components/ui/Card.tsx
function v(v) {
	r("Card", v.className);
	let y = a(), b = s(), x = Math.min(6, Math.max(1, f()) + 1), { title: S, titleRef: C, description: w, count: T, status: E, icon: D, centered: O, centerBody: k, actions: A, view: j, legend: M, footer: N, pattern: P, translucent: F, loading: I, children: L, className: R, ...z } = v;
	n(typeof S == "string" && !!S.trim(), "Card:title", "[ui/Card] Supply a non-empty title (C1). See RULEBOOK.md#c1."), t("Card", "icon", D, "C1"), n(b !== "card", "Card:nested", "[ui/Card] Avoid nesting Cards (C2). See RULEBOOK.md#c2.");
	let B = [
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6"
	][x - 1], V = /* @__PURE__ */ _(B, {
		ref: C,
		tabIndex: C ? -1 : void 0,
		className: e("ui-card-title text-text-primary flex items-center text-sm font-semibold", O ? "flex-col gap-4" : "gap-2", !O && !E && "flex-1"),
		children: [D && /* @__PURE__ */ g(D, {
			"aria-hidden": "true",
			className: O ? "text-accent-fg h-12 w-12" : "h-4 w-4 shrink-0"
		}), S]
	}), H = /* @__PURE__ */ _(h, { children: [E ? /* @__PURE__ */ _("div", {
		className: e("flex items-center gap-2", O ? "flex-col" : "flex-1"),
		children: [V, /* @__PURE__ */ g(l, {
			tone: E.tone,
			children: E.label
		})]
	}) : V, T !== void 0 && /* @__PURE__ */ g("span", {
		className: "text-text-tertiary text-xs tabular-nums",
		children: T
	})] });
	return /* @__PURE__ */ g(d, {
		value: x,
		children: /* @__PURE__ */ g("div", {
			...z,
			className: e("ui-glass border-border overflow-hidden rounded-md border", F ? "ui-card-translucent" : "bg-bg-card", R),
			children: /* @__PURE__ */ _(o, {
				value: "card",
				children: [
					/* @__PURE__ */ _("div", {
						"data-control-size": y,
						className: O ? "mt-8 flex flex-col items-center gap-4 px-4 pt-2 text-center" : "ui-bar border-border flex flex-wrap items-center gap-2 border-b px-3 py-2.5",
						children: [
							O ? H : /* @__PURE__ */ g("div", {
								className: "flex flex-auto items-center gap-2",
								children: H
							}),
							j && /* @__PURE__ */ g(c, {
								"aria-label": S,
								...j
							}),
							!!A?.length && (O ? /* @__PURE__ */ g(u, { actions: A }) : /* @__PURE__ */ g("div", {
								className: "flex flex-wrap items-center gap-2",
								children: /* @__PURE__ */ g(u, { actions: A })
							})),
							w && /* @__PURE__ */ g("p", {
								className: e("text-text-secondary w-full text-xs", O && "max-w-md"),
								children: w
							}),
							M?.map(({ label: t, tone: n }) => /* @__PURE__ */ _("span", {
								className: "text-text-secondary flex items-center gap-1 text-xs",
								children: [/* @__PURE__ */ g("span", { className: e("h-2 w-2 rounded-full", i(n).dot) }), t]
							}, t))
						]
					}),
					/* @__PURE__ */ g("div", {
						className: e("ui-surface-body flex flex-col gap-3 p-3", k && "items-center", O && "mb-6 items-center pt-4 text-center", P === "dots" && "ui-dot-grid"),
						children: I ? /* @__PURE__ */ g(m, {
							size: "inline",
							label: `Loading ${S}`
						}) : L
					}),
					N && /* @__PURE__ */ g("div", {
						"data-control-size": y,
						className: "ui-bar border-border bg-bg-primary/50 flex flex-col justify-center border-t px-3 py-2.5",
						children: /* @__PURE__ */ g(p, {
							actions: N,
							resetOnCancel: !0
						})
					})
				]
			})
		})
	});
}
//#endregion
export { v as Card };
