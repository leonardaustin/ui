import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useId as r, useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { ChevronDown as s, ChevronRight as c } from "lucide-react";
//#region src/components/ui/Disclosure.tsx
function l({ title: l, chevronPosition: u = "end", leading: d, preview: f, open: p, defaultOpen: m = !1, onOpenChange: h, meta: g, children: _, className: v, keepMounted: y = !0, variant: b = "bordered", ref: x, ...S }) {
	t("Disclosure", v);
	let [C, w] = i(m), T = p ?? C, E = typeof g == "function" ? g(T) : g, D = r(), O = b === "bordered", k = b === "plain", A = b === "row", j = !T && !!f, M = n(), N = u === "start", P = /* @__PURE__ */ a(N ? c : s, {
		"aria-hidden": "true",
		className: e("text-text-tertiary h-3.5 w-3.5 shrink-0 transition-transform duration-[100ms]", T && (N ? "rotate-90" : "rotate-180"))
	});
	function F() {
		p === void 0 && w(!T), h?.(!T);
	}
	return /* @__PURE__ */ o("div", {
		...S,
		ref: x,
		className: e(!k && "ui-disclosure", O && "border-border rounded-md border", A && "border-border border-t", v),
		children: [/* @__PURE__ */ o("button", {
			type: "button",
			id: `${D}-trigger`,
			"aria-expanded": T,
			"aria-controls": `${D}-content`,
			onClick: F,
			"data-control-size": M,
			className: e(M === "comfortable" && "ui-sized-control", "ui-disclosure-trigger text-text-primary hover:bg-bg-hover flex cursor-pointer items-center gap-2 rounded-md py-2 text-left font-medium transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent", O ? "px-3 text-sm" : "ui-text-body px-0", A && "pt-3 pb-1", k && E == null && !j ? "w-fit max-w-full" : "w-full"),
			children: [
				N && P,
				d,
				/* @__PURE__ */ a("span", {
					className: e("min-w-0", !j && (!k || E != null) && "flex-1", A && "truncate font-bold"),
					children: l
				}),
				j && /* @__PURE__ */ a("span", {
					className: "ui-disclosure-preview text-text-tertiary flex-1 truncate text-xs font-normal",
					children: f
				}),
				E != null && /* @__PURE__ */ a("span", {
					className: "text-text-tertiary shrink-0 text-xs font-normal",
					children: E
				}),
				!N && P
			]
		}), /* @__PURE__ */ a("div", {
			id: `${D}-content`,
			hidden: !T,
			className: e("ui-disclosure-panel text-text-secondary py-2", O ? "px-3 text-xs" : "ui-text-body px-0"),
			children: (T || y) && _
		})]
	});
}
//#endregion
export { l as Disclosure };
