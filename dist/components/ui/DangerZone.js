import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/ui/DangerZone.tsx
function i({ title: i = "Danger Zone", description: a, children: o, className: s, ref: c, ...l }) {
	return t("DangerZone", s), /* @__PURE__ */ r("div", {
		ref: c,
		...l,
		className: e("border-border mt-8 border-t pt-6", s),
		children: [
			/* @__PURE__ */ n("h3", {
				className: "text-danger-fg mb-2 text-xs font-semibold",
				children: i
			}),
			a && /* @__PURE__ */ n("p", {
				className: "text-text-secondary mb-3 text-xs",
				children: a
			}),
			o
		]
	});
}
//#endregion
export { i as DangerZone };
