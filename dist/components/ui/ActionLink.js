import { cn as e } from "../../lib/cn.js";
import { Anchor as t } from "../../providers/LinkProvider.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { buttonBaseStyles as r, sizeStyles as i, variantStyles as a } from "./buttonStyles.js";
import { jsx as o } from "react/jsx-runtime";
//#region src/components/ui/ActionLink.tsx
function s({ appearance: s = "inline", renderLink: c, className: l, ...u }) {
	let d = n(), f = s === "secondary" || s === "primary", p = {
		...u,
		...f && {
			"data-control-size": d,
			"data-variant": s,
			"data-size": "sm"
		},
		className: e(f ? [
			"ui-sized-control",
			r,
			a[s],
			i.sm
		] : [
			"focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
			"text-accent-fg underline-offset-2",
			s === "row" ? "hover:underline" : "underline"
		], l)
	};
	return c ? c(p) : /* @__PURE__ */ o(t, { ...p });
}
//#endregion
export { s as ActionLink };
