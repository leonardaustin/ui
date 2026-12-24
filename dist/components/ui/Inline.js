import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { flexAlign as r, flexJustify as i, responsiveStyle as a, spacingStyle as o } from "../../lib/layout.js";
import { createElement as s } from "react";
import { jsx as c } from "react/jsx-runtime";
//#region src/components/ui/Inline.tsx
function l(e) {
	return n("Inline", e.className), t("Inline", "gap", e.gap, "P9"), /* @__PURE__ */ c(u, { ...e });
}
function u({ as: t, gap: n, gapX: c, gapY: l, align: u = "stretch", justify: d = "start", wrap: f = !1, inline: p = !1, stackBelow: m, className: h, ...g }) {
	return s(t ?? "div", {
		...g,
		className: e("ui-inline", h),
		style: {
			...o(n, c, l),
			"--ui-align": r(u),
			"--ui-justify": i(d),
			"--ui-wrap": f ? "wrap" : "nowrap",
			"--ui-display": p ? "inline-flex" : "flex",
			...a("direction", m ? {
				base: "column",
				[m]: "row"
			} : "row", (e) => e, "row")
		}
	});
}
//#endregion
export { l as Inline, u as InternalInline };
