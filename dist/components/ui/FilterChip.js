import { devCheck as e, useClassNameWarning as t } from "../../lib/dev.js";
import { Button as n } from "./Button.js";
import { jsx as r } from "react/jsx-runtime";
import { X as i } from "lucide-react";
//#region src/components/ui/FilterChip.tsx
function a({ label: a, onClear: o, disabled: s, ...c }) {
	return t("FilterChip", c.className), e(!!a?.trim(), "FilterChip:label", "[ui/FilterChip] Supply a label (F3). See RULEBOOK.md#f3."), e(typeof o == "function", "FilterChip:clear", "[ui/FilterChip] Supply onClear (F3). See RULEBOOK.md#f3."), /* @__PURE__ */ r(n, {
		...c,
		variant: "secondary",
		size: "xs",
		icon: i,
		"aria-label": `Clear ${a}`,
		onClick: o,
		disabled: s,
		children: a
	});
}
//#endregion
export { a as FilterChip };
