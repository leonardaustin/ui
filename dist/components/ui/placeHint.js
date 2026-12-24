import { cn as e } from "../../lib/cn.js";
import { jsx as t } from "react/jsx-runtime";
//#region src/components/ui/placeHint.tsx
function n(n, r, i = "above", a = "text-text-secondary") {
	let o = n ? /* @__PURE__ */ t("p", {
		id: r,
		className: e(a, "text-xs"),
		children: n
	}) : null;
	return i === "below" ? [null, o] : [o, null];
}
//#endregion
export { n as placeHint };
