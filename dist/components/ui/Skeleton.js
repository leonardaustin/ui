import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n } from "react/jsx-runtime";
//#region src/components/ui/Skeleton.tsx
function r({ className: r, width: i, height: a, ref: o, ...s }) {
	return t("Skeleton", r), /* @__PURE__ */ n("div", {
		ref: o,
		...s,
		"aria-hidden": "true",
		className: e("ui-skeleton rounded-md bg-bg-tertiary", r),
		style: {
			width: i,
			height: a
		}
	});
}
//#endregion
export { r as Skeleton };
