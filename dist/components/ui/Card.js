import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { toneClasses as i } from "../../lib/tones.js";
import { useControlSize as a } from "../../providers/ControlSizeContext.js";
import { SurfaceContext as o, useSurface as s } from "../../providers/SurfaceContext.js";
import { Anchor as c } from "../../providers/LinkProvider.js";
import { RadioPill as l } from "./RadioPill.js";
import { Badge as u } from "./Badge.js";
import { ActionButtons as d } from "./ActionButton.js";
import { HeadingLevelContext as f, useHeadingLevel as p } from "../../providers/HeadingLevelContext.js";
import { FormActions as m } from "./FormActions.js";
import { LoadingSpinner as h } from "./LoadingSpinner.js";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
//#region src/components/ui/Card.tsx
function y(y) {
	r("Card", y.className);
	let b = a(), x = s(), S = Math.min(6, Math.max(1, p()) + 1), { title: C, titleRef: w, titleHref: T, description: E, count: D, status: O, icon: k, centered: A, centerBody: j, actions: M, view: N, legend: P, footer: F, pattern: I, translucent: L, loading: R, children: z, className: B, ...V } = y;
	n(typeof C == "string" && !!C.trim(), "Card:title", "[ui/Card] Supply a non-empty title (C1). See RULEBOOK.md#c1."), t("Card", "icon", k, "C1"), n(x !== "card", "Card:nested", "[ui/Card] Avoid nesting Cards (C2). See RULEBOOK.md#c2.");
	let H = [
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6"
	][S - 1], U = /* @__PURE__ */ v(H, {
		ref: w,
		tabIndex: w ? -1 : void 0,
		className: e("ui-card-title text-text-primary flex items-center text-sm font-semibold", A ? "flex-col gap-4" : "gap-2", !A && !O && "flex-1"),
		children: [k && /* @__PURE__ */ _(k, {
			"aria-hidden": "true",
			className: A ? "text-accent-fg h-12 w-12" : "h-4 w-4 shrink-0"
		}), T === void 0 ? C : /* @__PURE__ */ _(c, {
			className: "hover:underline",
			href: T,
			children: C
		})]
	}), W = /* @__PURE__ */ v(g, { children: [O ? /* @__PURE__ */ v("div", {
		className: e("flex items-center gap-2", A ? "flex-col" : "flex-1"),
		children: [U, /* @__PURE__ */ _(u, {
			tone: O.tone,
			children: O.label
		})]
	}) : U, D !== void 0 && /* @__PURE__ */ _("span", {
		className: "text-text-tertiary text-xs tabular-nums",
		children: D
	})] });
	return /* @__PURE__ */ _(f, {
		value: S,
		children: /* @__PURE__ */ _("div", {
			...V,
			className: e("ui-glass border-border overflow-hidden rounded-md border", L ? "ui-card-translucent" : "bg-bg-card", B),
			children: /* @__PURE__ */ v(o, {
				value: "card",
				children: [
					/* @__PURE__ */ v("div", {
						"data-control-size": b,
						"data-linked-card-header": T !== void 0 || void 0,
						className: A ? "mt-8 flex flex-col items-center gap-4 px-4 pt-2 text-center" : "ui-bar border-border flex flex-wrap items-center gap-2 border-b px-3 py-2.5",
						children: [
							A ? W : /* @__PURE__ */ _("div", {
								className: "flex flex-auto items-center gap-2",
								children: W
							}),
							N && /* @__PURE__ */ _(l, {
								"aria-label": C,
								...N
							}),
							!!M?.length && (A ? /* @__PURE__ */ _(d, { actions: M }) : /* @__PURE__ */ _("div", {
								className: "flex flex-wrap items-center gap-2",
								children: /* @__PURE__ */ _(d, { actions: M })
							})),
							E && /* @__PURE__ */ _("p", {
								className: e("text-text-secondary w-full text-xs", A && "max-w-md"),
								children: E
							}),
							P?.map(({ label: t, tone: n }) => /* @__PURE__ */ v("span", {
								className: "text-text-secondary flex items-center gap-1 text-xs",
								children: [/* @__PURE__ */ _("span", { className: e("h-2 w-2 rounded-full", i(n).dot) }), t]
							}, t))
						]
					}),
					/* @__PURE__ */ _("div", {
						className: e("ui-surface-body flex flex-col gap-3 p-3", j && "items-center", A && "mb-6 items-center pt-4 text-center", I === "dots" && "ui-dot-grid"),
						children: R ? /* @__PURE__ */ _(h, {
							size: "inline",
							label: `Loading ${C}`
						}) : z
					}),
					F && /* @__PURE__ */ _("div", {
						"data-control-size": b,
						className: "ui-bar border-border bg-bg-primary/50 flex flex-col justify-center border-t px-3 py-2.5",
						children: /* @__PURE__ */ _(m, {
							actions: F,
							resetOnCancel: !0
						})
					})
				]
			})
		})
	});
}
//#endregion
export { y as Card };
