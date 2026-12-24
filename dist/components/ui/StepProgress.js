import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Check as i } from "lucide-react";
//#region src/components/ui/StepProgress.tsx
function a({ steps: a, currentStep: o, className: s, ref: c, ...l }) {
	return t("StepProgress", s), /* @__PURE__ */ n("ol", {
		role: "list",
		ref: c,
		...l,
		className: e("ui-step-progress flex items-center justify-between", s),
		children: a.map((t, s) => /* @__PURE__ */ r("li", {
			"aria-current": s === o ? "step" : void 0,
			className: e("flex items-center", s < a.length - 1 && "flex-1"),
			children: [/* @__PURE__ */ r("div", {
				className: "flex flex-col items-center",
				children: [
					/* @__PURE__ */ n("div", {
						className: e("flex h-8 w-8 items-center justify-center rounded-full text-xs", s < o && "bg-accent text-text-on-accent", s === o && "border-accent text-accent-fg border-2 font-semibold", s > o && "bg-bg-tertiary border-border text-text-tertiary border"),
						children: s < o ? /* @__PURE__ */ n(i, { className: "h-4 w-4" }) : s + 1
					}),
					/* @__PURE__ */ n("span", {
						className: e("text-2xs mt-1.5 sm:block", s !== o && "hidden", s === o && "text-accent-fg", s < o && "text-text-primary", s > o && "text-text-tertiary"),
						children: t.label
					}),
					t.description && /* @__PURE__ */ n("span", {
						className: "text-2xs text-text-secondary mt-0.5 hidden sm:block",
						children: t.description
					})
				]
			}), s < a.length - 1 && /* @__PURE__ */ n("div", { className: e("mx-2 h-0.5 flex-1", s < o ? "bg-accent" : "bg-border") })]
		}, t.label))
	});
}
//#endregion
export { a as StepProgress };
