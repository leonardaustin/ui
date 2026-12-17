import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useId as n, useState as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { ChevronDown as o } from "lucide-react";
//#region src/components/ui/Disclosure.tsx
function s({ title: s, open: c, defaultOpen: l = !1, onOpenChange: u, meta: d, children: f, className: p, keepMounted: m = !0, variant: h = "bordered", ref: g, ..._ }) {
	t("Disclosure", p);
	let [v, y] = r(l), b = c ?? v, x = n(), S = h === "plain";
	function C() {
		c === void 0 && y(!b), u?.(!b);
	}
	return /* @__PURE__ */ a("div", {
		..._,
		ref: g,
		className: e(!S && "border-border rounded-md border", p),
		children: [/* @__PURE__ */ a("button", {
			type: "button",
			id: `${x}-trigger`,
			"aria-expanded": b,
			"aria-controls": `${x}-content`,
			onClick: C,
			className: e("text-text-primary hover:bg-bg-hover flex cursor-pointer items-center gap-2 rounded-md py-2 text-left font-medium transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent", S ? "ui-text-body px-0" : "px-3 text-sm", S && d == null ? "w-fit max-w-full" : "w-full"),
			children: [
				/* @__PURE__ */ i("span", {
					className: e("min-w-0", (!S || d != null) && "flex-1"),
					children: s
				}),
				d != null && /* @__PURE__ */ i("span", {
					className: "text-text-tertiary shrink-0 text-xs font-normal",
					children: d
				}),
				/* @__PURE__ */ i(o, {
					"aria-hidden": "true",
					className: e("text-text-tertiary h-3.5 w-3.5 shrink-0 transition-transform duration-[100ms]", b && "rotate-180")
				})
			]
		}), /* @__PURE__ */ i("div", {
			id: `${x}-content`,
			hidden: !b,
			className: e("text-text-secondary py-2", S ? "ui-text-body px-0" : "px-3 text-xs"),
			children: (b || m) && f
		})]
	});
}
//#endregion
export { s as Disclosure };
