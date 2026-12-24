import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { Loader2 as a } from "lucide-react";
//#region src/components/ui/LoadingSpinner.tsx
var o = {
	sm: "w-4 h-4",
	md: "w-6 h-6",
	lg: "w-8 h-8",
	inline: "w-4 h-4"
};
function s({ className: s, size: c = "md", inline: l, showLabel: u = !1, label: d, ref: f, ...p }) {
	n("LoadingSpinner", s), t("LoadingSpinner", "label", d, "S3");
	let m = l || c === "inline";
	return /* @__PURE__ */ i(m ? "span" : "div", {
		role: d ? "status" : void 0,
		...p,
		ref: f,
		className: e(m ? "inline-flex" : "flex min-h-[200px]", "items-center justify-center", u && d && "gap-2", s),
		children: [/* @__PURE__ */ r(a, {
			"aria-hidden": "true",
			className: e("text-accent animate-spin", o[c])
		}), d && /* @__PURE__ */ r("span", {
			className: u ? "text-text-secondary text-xs" : "sr-only fixed",
			children: d
		})]
	});
}
//#endregion
export { s as LoadingSpinner };
