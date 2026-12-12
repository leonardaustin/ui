import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { buttonBaseStyles as n, sizeStyles as r, variantStyles as i } from "./buttonStyles.js";
import { jsx as a } from "react/jsx-runtime";
//#region src/components/ui/ActionLink.tsx
function o({ appearance: o = "inline", controlSize: s, renderLink: c, className: l, ...u }) {
	let d = t(s), f = o !== "inline", p = {
		...u,
		...f && {
			"data-control-size": d,
			"data-variant": o,
			"data-size": "md"
		},
		className: e(f ? [
			"ui-sized-control",
			n,
			i[o],
			r.md
		] : ["focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", "text-accent-fg underline underline-offset-2"], l)
	};
	return c ? c(p) : /* @__PURE__ */ a("a", { ...p });
}
//#endregion
export { o as ActionLink };
