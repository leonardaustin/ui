import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n } from "react/jsx-runtime";
//#region src/components/ui/ProseContent.tsx
function r({ children: r, className: i, ref: a, ...o }) {
	return t("ProseContent", i), /* @__PURE__ */ n("div", {
		ref: a,
		...o,
		className: e("ui-prose", i),
		children: r
	});
}
//#endregion
export { r as ProseContent };
