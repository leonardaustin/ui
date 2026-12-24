import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n } from "react/jsx-runtime";
//#region src/components/ui/OverlineLabel.tsx
function r({ children: r, className: i, ref: a, ...o }) {
	return t("OverlineLabel", i), /* @__PURE__ */ n("span", {
		...o,
		ref: a,
		className: e("text-2xs text-text-tertiary font-label font-medium tracking-wider uppercase", i),
		children: r
	});
}
//#endregion
export { r as OverlineLabel };
