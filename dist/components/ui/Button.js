import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { buttonBaseStyles as n, sizeStyles as r, variantStyles as i } from "./buttonStyles.js";
import "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { Loader2 as s } from "lucide-react";
//#region src/components/ui/Button.tsx
var c = {
	xs: "h-6 w-6",
	sm: "h-7 w-7",
	md: "h-8 w-8",
	lg: "h-9 w-9"
}, l = {
	xs: "text-2xs gap-1",
	sm: "text-xs gap-1.5",
	md: "text-xs gap-2",
	lg: "text-sm gap-2"
}, u = {
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-3.5 w-3.5",
	lg: "h-4 w-4"
}, d = {
	sm: "hidden sm:inline",
	md: "hidden md:inline",
	lg: "hidden lg:inline"
}, f = {
	sm: {
		xs: "px-1 sm:px-2",
		sm: "px-1.5 sm:px-2.5",
		md: "px-2 sm:px-3",
		lg: "px-2.5 sm:px-4"
	},
	md: {
		xs: "px-1 md:px-2",
		sm: "px-1.5 md:px-2.5",
		md: "px-2 md:px-3",
		lg: "px-2.5 md:px-4"
	},
	lg: {
		xs: "px-1 lg:px-2",
		sm: "px-1.5 lg:px-2.5",
		md: "px-2 lg:px-3",
		lg: "px-2.5 lg:px-4"
	}
};
function p({ variant: p = "secondary", size: m = "md", controlSize: h, loading: g, pressed: _, icon: v, hideLabel: y, multiline: b, className: x, children: S, disabled: C, ref: w, ...T }) {
	let E = t(h), D = p === "icon", O = p === "link", k = _ ?? (T["aria-pressed"] === !0 || T["aria-pressed"] === "true"), A = y === !0 ? "sm" : y === !1 ? void 0 : y;
	return /* @__PURE__ */ o("button", {
		type: "button",
		ref: w,
		"data-control-size": E,
		"data-variant": p,
		"data-size": m,
		"data-pressed": _ !== void 0 || T["aria-pressed"] !== void 0 ? String(k) : void 0,
		"data-hide-label": A && !D ? "" : void 0,
		"data-multiline": b && !D && !O ? "" : void 0,
		disabled: C || g,
		className: e((!O || E === "comfortable") && "ui-sized-control", n, b && !D && !O && "ui-button-multiline", i[p], k && (p === "secondary" || p === "ghost" || D) && "text-text-primary", D ? c[m] : O ? l[m] : r[m], A && !D && !O && f[A]?.[m], x),
		...T,
		"aria-pressed": _ ?? T["aria-pressed"],
		children: [
			g && /* @__PURE__ */ a(s, { className: "h-3.5 w-3.5 animate-spin" }),
			v && !g && /* @__PURE__ */ a(v, { className: u[m] }),
			S && (A ? /* @__PURE__ */ a("span", {
				className: d[A],
				children: S
			}) : S)
		]
	});
}
//#endregion
export { p as Button };
