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
function s({ className: s, size: c = "md", showLabel: l = !1, label: u, ref: d, ...f }) {
	return n("LoadingSpinner", s), t("LoadingSpinner", "label", u, "S3"), /* @__PURE__ */ i(c === "inline" ? "span" : "div", {
		role: u ? "status" : void 0,
		...f,
		ref: d,
		className: e(c === "inline" ? "inline-flex" : "flex min-h-[200px]", "items-center justify-center", l && u && "gap-2", s),
		children: [/* @__PURE__ */ r(a, {
			"aria-hidden": "true",
			className: e("text-accent animate-spin", o[c])
		}), u && /* @__PURE__ */ r("span", {
			className: l ? "text-text-secondary text-xs" : "sr-only",
			children: u
		})]
	});
}
//#endregion
export { s as LoadingSpinner };
