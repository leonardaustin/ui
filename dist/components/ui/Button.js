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
function p({ variant: p = "secondary", size: m = "md", controlSize: h, loading: g, pressed: _, icon: v, hideLabel: y, className: b, children: x, disabled: S, ref: C, ...w }) {
	let T = t(h), E = p === "icon", D = p === "link", O = _ ?? (w["aria-pressed"] === !0 || w["aria-pressed"] === "true"), k = y === !0 ? "sm" : y === !1 ? void 0 : y;
	return /* @__PURE__ */ o("button", {
		type: "button",
		ref: C,
		"data-control-size": T,
		"data-variant": p,
		"data-size": m,
		"data-pressed": _ !== void 0 || w["aria-pressed"] !== void 0 ? String(O) : void 0,
		"data-hide-label": k && !E ? "" : void 0,
		disabled: S || g,
		className: e((!D || T === "comfortable") && "ui-sized-control", n, i[p], O && (p === "secondary" || p === "ghost" || E) && "text-text-primary", E ? c[m] : D ? l[m] : r[m], k && !E && !D && f[k]?.[m], b),
		...w,
		"aria-pressed": _ ?? w["aria-pressed"],
		children: [
			g && /* @__PURE__ */ a(s, { className: "h-3.5 w-3.5 animate-spin" }),
			v && !g && /* @__PURE__ */ a(v, { className: u[m] }),
			x && (k ? /* @__PURE__ */ a("span", {
				className: d[k],
				children: x
			}) : x)
		]
	});
}
//#endregion
export { p as Button };
