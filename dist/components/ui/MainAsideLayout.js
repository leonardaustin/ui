import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/ui/MainAsideLayout.tsx
function i({ children: i, aside: a, divider: o = !1, className: s, ...c }) {
	return t("MainAsideLayout", s), /* @__PURE__ */ n("div", {
		...c,
		className: e("ui-main-aside", s),
		children: /* @__PURE__ */ r("div", {
			className: "ui-main-aside-grid",
			children: [/* @__PURE__ */ n("div", { children: i }), /* @__PURE__ */ n("aside", {
				className: o ? "ui-main-aside-divider" : void 0,
				children: a
			})]
		})
	});
}
//#endregion
export { i as MainAsideLayout };
