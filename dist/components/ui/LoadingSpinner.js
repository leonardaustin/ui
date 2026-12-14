import { cn as e } from "../../lib/cn.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { Loader2 as r } from "lucide-react";
//#region src/components/ui/LoadingSpinner.tsx
var i = {
	sm: "w-4 h-4",
	md: "w-6 h-6",
	lg: "w-8 h-8",
	inline: "w-4 h-4"
};
function a({ className: a, size: o = "md", showLabel: s = !1, label: c = o === "inline" || s ? "Loading…" : void 0, ref: l, ...u }) {
	return /* @__PURE__ */ n(o === "inline" ? "span" : "div", {
		role: c ? "status" : void 0,
		...u,
		ref: l,
		className: e(o === "inline" ? "inline-flex" : "flex min-h-[200px]", "items-center justify-center", s && c && "gap-2", a),
		children: [/* @__PURE__ */ t(r, {
			"aria-hidden": "true",
			className: e("text-accent animate-spin", i[o])
		}), c && /* @__PURE__ */ t("span", {
			className: s ? "text-text-secondary text-xs" : "sr-only",
			children: c
		})]
	});
}
//#endregion
export { a as LoadingSpinner };
