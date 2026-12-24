import { cn as e } from "../../lib/cn.js";
import { InlineFormContext as t } from "./InlineFormContext.js";
import { useContext as n } from "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/placeHint.tsx
function i(i, a, o = "above", s = "text-text-secondary") {
	let c = n(t), l = i ? /* @__PURE__ */ r("p", {
		id: a,
		className: e(s, "text-xs"),
		children: i
	}) : null;
	return o === "below" && !c ? [null, l] : [l, null];
}
//#endregion
export { i as usePlacedHint };
