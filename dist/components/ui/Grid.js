import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { columnTemplate as r, responsiveStyle as i, spacingStyle as a } from "../../lib/layout.js";
import { createElement as o } from "react";
//#region src/components/ui/Grid.tsx
function s({ as: s, inset: c, columns: l, gap: u, gapX: d, gapY: f, align: p = "stretch", justify: m = "stretch", className: h, ...g }) {
	return n("Grid", h), t("Grid", "gap", u, "P9"), t("Grid", "columns", l, "P9"), o(s ?? "div", {
		...g,
		className: e("ui-grid", c && "bg-bg-primary border-border rounded-md border p-2", h),
		style: {
			...a(u, d, f),
			...i("columns", l ?? 1, r, 1),
			"--ui-align": p,
			"--ui-justify": m
		}
	});
}
//#endregion
export { s as Grid };
