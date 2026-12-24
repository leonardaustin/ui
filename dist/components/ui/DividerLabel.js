import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/ui/DividerLabel.tsx
function i({ children: i, className: a, ref: o, ...s }) {
	return t("DividerLabel", a), /* @__PURE__ */ r("div", {
		...s,
		ref: o,
		className: e("my-6 flex items-center gap-3", a),
		children: [
			/* @__PURE__ */ n("div", { className: "border-border flex-1 border-t" }),
			/* @__PURE__ */ n("span", {
				className: "text-text-tertiary text-xs",
				children: i
			}),
			/* @__PURE__ */ n("div", { className: "border-border flex-1 border-t" })
		]
	});
}
//#endregion
export { i as DividerLabel };
