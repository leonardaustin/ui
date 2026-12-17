import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/SplitPaneLayout.tsx
function i({ children: i, direction: a, className: o, ref: s, ...c }) {
	return n("SplitPaneLayout", o), t("SplitPaneLayout", "direction", a, "P2"), /* @__PURE__ */ r("div", {
		ref: s,
		...c,
		className: e("-m-4 md:-m-6", "flex h-[calc(100vh-var(--topbar-height)-var(--bottomnav-height))] gap-0 md:h-[calc(100vh-var(--topbar-height))]", a === "column" && "flex-col", o),
		children: i
	});
}
function a({ children: t, padded: i, className: a, ref: o, ...s }) {
	return n("SplitPaneLayout.Main", a), /* @__PURE__ */ r("div", {
		ref: o,
		...s,
		className: e("flex min-h-0 min-w-0 flex-1 flex-col", i ? "overflow-y-auto p-4 md:p-6" : "overflow-hidden", a),
		children: t
	});
}
var o = /*#__PURE__*/ Object.assign(i, { Main: a });
//#endregion
export { o as SplitPaneLayout };
