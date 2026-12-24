import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/Meter.tsx
function i({ className: i, label: a, ...o }) {
	return n("Meter", i), t("Meter", "name", o["aria-labelledby"] ?? o["aria-label"] ?? a, "F6"), /* @__PURE__ */ r("meter", {
		className: e("ui-meter", i),
		...o,
		"aria-label": o["aria-label"] ?? a
	});
}
//#endregion
export { i as Meter };
