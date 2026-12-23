import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { flexAlign as r, flexJustify as i, spacingStyle as a } from "../../lib/layout.js";
import { createElement as o } from "react";
import { jsx as s } from "react/jsx-runtime";
//#region src/components/ui/Stack.tsx
function c(e) {
	return n("Stack", e.className), t("Stack", "gap", e.gap, "P9"), /* @__PURE__ */ s(l, { ...e });
}
function l({ as: t, gap: n, maxWidth: s, maxHeight: c, align: l = "stretch", justify: u = "start", className: d, ...f }) {
	return o(t ?? "div", {
		...f,
		className: e("ui-stack", d),
		style: {
			...a(n),
			maxWidth: s,
			maxHeight: c,
			overflowY: c ? "auto" : void 0,
			"--ui-align": r(l),
			"--ui-justify": i(u)
		}
	});
}
//#endregion
export { l as InternalStack, c as Stack };
