import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { responsiveStyle as n } from "../../lib/layout.js";
import { createElement as r } from "react";
//#region src/components/ui/GridItem.tsx
function i({ as: i, span: a = 1, className: o, ...s }) {
	return t("GridItem", o), r(i ?? "div", {
		...s,
		className: e("ui-grid-item", o),
		style: { ...n("span", a, (e) => `span ${e} / span ${e}`, 1) }
	});
}
//#endregion
export { i as GridItem };
