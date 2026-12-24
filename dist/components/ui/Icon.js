import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { toneClasses as r } from "../../lib/tones.js";
import { jsx as i } from "react/jsx-runtime";
//#region src/components/ui/Icon.tsx
function a({ icon: a, tone: o, className: s, ...c }) {
	if (n("Icon", s), t("Icon", "icon", a, "I1"), !a) return null;
	let l = c["aria-label"] || c["aria-labelledby"];
	return /* @__PURE__ */ i(a, {
		size: "1em",
		className: e("inline-block shrink-0", o && r(o).text, s),
		role: l ? "img" : void 0,
		"aria-hidden": l ? void 0 : !0,
		...c
	});
}
//#endregion
export { a as Icon };
