import { cn as e } from "../../lib/cn.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/components/ui/MainAsideLayout.tsx
function r({ children: r, aside: i, divider: a = !1, className: o, ...s }) {
	return /* @__PURE__ */ t("div", {
		...s,
		className: e("ui-main-aside", o),
		children: /* @__PURE__ */ n("div", {
			className: "ui-main-aside-grid",
			children: [/* @__PURE__ */ t("div", { children: r }), /* @__PURE__ */ t("aside", {
				className: a ? "ui-main-aside-divider" : void 0,
				children: i
			})]
		})
	});
}
//#endregion
export { r as MainAsideLayout };
