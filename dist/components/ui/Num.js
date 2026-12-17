import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/Num.tsx
var i = "—";
function a(i) {
	n("Num", i.className), t("value" in i, "Num:value", "[ui/Num] Supply value (Y6). See RULEBOOK.md#y6.");
	let { value: a, kind: o = "number", currency: s = "USD", locale: c = "en-US", className: l, ...u } = i, d = o === "currency" ? {
		style: o,
		currency: s
	} : o === "percent" ? {
		style: o,
		maximumFractionDigits: 2
	} : {};
	return /* @__PURE__ */ r("span", {
		...u,
		className: e("tabular-nums", l),
		children: a != null && Number.isFinite(a) ? new Intl.NumberFormat(c, d).format(a) : "—"
	});
}
//#endregion
export { i as EMPTY_VALUE, a as Num };
