import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { buttonBaseStyles as n, sizeStyles as r, variantStyles as i } from "./buttonStyles.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Loader2 as c } from "lucide-react";
//#region src/components/ui/Button.tsx
var l = {
	xs: "h-6 w-6",
	sm: "h-7 w-7",
	md: "h-8 w-8",
	lg: "h-9 w-9"
}, u = {
	xs: "text-2xs gap-1",
	sm: "text-xs gap-1.5",
	md: "text-xs gap-2",
	lg: "text-sm gap-2"
}, d = {
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-3.5 w-3.5",
	lg: "h-4 w-4"
}, f = {
	sm: "hidden sm:inline",
	md: "hidden md:inline",
	lg: "hidden lg:inline"
}, p = {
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
function m({ variant: m = "secondary", size: h = "md", controlSize: g, loading: _, pressed: v, icon: y, hideLabel: b, multiline: x, className: S, children: C, disabled: w, ref: T, ...E }) {
	let D = a(), O = t(g), k = m === "icon", A = m === "link", j = v ?? (E["aria-pressed"] === !0 || E["aria-pressed"] === "true"), M = b === !0 ? "sm" : b === !1 ? void 0 : b;
	return /* @__PURE__ */ s("button", {
		type: "button",
		ref: T,
		"data-control-size": O,
		"data-variant": m,
		"data-size": h,
		"data-pressed": v !== void 0 || E["aria-pressed"] !== void 0 ? String(j) : void 0,
		"data-hide-label": M && !k ? "" : void 0,
		"data-multiline": x && !k && !A ? "" : void 0,
		disabled: w || _,
		className: e((!A || O === "comfortable") && "ui-sized-control", n, x && !k && !A && "ui-button-multiline", i[m], j && (m === "secondary" || m === "ghost" || k) && "text-text-primary", k ? l[h] : A ? u[h] : r[h], M && !k && !A && p[M]?.[h], S),
		...E,
		"aria-labelledby": E["aria-labelledby"] ?? (M && C && !E["aria-label"] ? D : void 0),
		"aria-pressed": v ?? E["aria-pressed"],
		children: [
			_ && /* @__PURE__ */ o(c, { className: "h-3.5 w-3.5 animate-spin" }),
			y && !_ && /* @__PURE__ */ o(y, { className: d[h] }),
			C && (M ? /* @__PURE__ */ o("span", {
				id: D,
				className: f[M],
				children: C
			}) : C)
		]
	});
}
//#endregion
export { m as Button };
