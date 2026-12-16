import { cn as e } from "../../lib/cn.js";
import { flexAlign as t, flexJustify as n, spacingStyle as r } from "../../lib/layout.js";
import { createElement as i } from "react";
//#region src/components/ui/Stack.tsx
function a({ as: a, gap: o = 0, maxWidth: s, maxHeight: c, align: l = "stretch", justify: u = "start", className: d, style: f, ...p }) {
	return i(a ?? "div", {
		...p,
		className: e("ui-stack", d),
		style: {
			...r(o),
			maxWidth: s,
			maxHeight: c,
			overflowY: c ? "auto" : void 0,
			"--ui-align": t(l),
			"--ui-justify": n(u),
			...f
		}
	});
}
//#endregion
export { a as Stack };
