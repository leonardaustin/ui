import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { columnTemplate as r, responsiveStyle as i, spacingStyle as a } from "../../lib/layout.js";
import { createElement as o } from "react";
//#region src/components/ui/Grid.tsx
function s({ as: s, columns: c, gap: l, gapX: u, gapY: d, align: f = "stretch", justify: p = "stretch", className: m, ...h }) {
	return n("Grid", m), t("Grid", "gap", l, "P9"), t("Grid", "columns", c, "P9"), o(s ?? "div", {
		...h,
		className: e("ui-grid", m),
		style: {
			...a(l, u, d),
			...i("columns", c ?? 1, r, 1),
			"--ui-align": f,
			"--ui-justify": p
		}
	});
}
//#endregion
export { s as Grid };
