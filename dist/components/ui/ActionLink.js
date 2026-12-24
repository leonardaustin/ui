import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { checkBackLink as r } from "../../lib/actions.js";
import { buttonBaseStyles as i, sizeStyles as a, variantStyles as o } from "./buttonStyles.js";
import { jsx as s } from "react/jsx-runtime";
//#region src/components/ui/ActionLink.tsx
function c({ appearance: c = "inline", renderLink: l, className: u, ...d }) {
	r(d.href, d["aria-label"] ?? d.children);
	let f = t(), p = c === "secondary" || c === "primary", m = {
		...d,
		...p && {
			"data-control-size": f,
			"data-variant": c,
			"data-size": "sm"
		},
		className: e(p ? [
			"ui-sized-control",
			i,
			o[c],
			a.sm
		] : [
			"focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
			"text-accent-fg underline-offset-2",
			c === "row" ? "hover:underline" : "underline"
		], u)
	};
	return l ? l(m) : /* @__PURE__ */ s(n, { ...m });
}
//#endregion
export { c as ActionLink };
