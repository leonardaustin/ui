import { devCheck as e, useClassNameWarning as t } from "../../lib/dev.js";
import { InternalBadge as n } from "./Badge.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/Status.tsx
function i({ of: i, value: a, ...o }) {
	t("Status", o.className);
	let s = Object.hasOwn(i, a) ? i[a] : void 0;
	return e(!!s, "Status:value", "[ui/Status] Use a value defined in the status map (K1). See RULEBOOK.md#k1."), s ? /* @__PURE__ */ r(n, {
		...o,
		tone: s.tone,
		children: s.label
	}) : null;
}
//#endregion
export { i as Status };
