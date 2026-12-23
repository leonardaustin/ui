import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n } from "react/jsx-runtime";
//#region src/components/ui/Kbd.tsx
function r({ children: r, className: i, ref: a, ...o }) {
	return t("Kbd", i), /* @__PURE__ */ n("kbd", {
		...o,
		ref: a,
		className: e("text-2xs inline-flex items-center px-1.5 py-0.5 font-mono font-medium", "bg-bg-tertiary text-text-secondary border-border rounded border", i),
		children: r
	});
}
//#endregion
export { r as Kbd };
