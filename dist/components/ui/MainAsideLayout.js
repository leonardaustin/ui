import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Grid as n } from "./Grid.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/ui/MainAsideLayout.tsx
function a({ children: a, aside: o, divider: s = !1, compact: c, className: l, ...u }) {
	return t("MainAsideLayout", l), c ? /* @__PURE__ */ i(n, {
		...u,
		className: l,
		gap: 3,
		columns: {
			base: 1,
			xl: "minmax(0, 1fr) 17.5rem"
		},
		children: [/* @__PURE__ */ r("div", {
			className: "grid",
			children: a
		}), /* @__PURE__ */ r("aside", {
			className: e("grid", s && "ui-compact-aside-divider"),
			children: o
		})]
	}) : /* @__PURE__ */ r("div", {
		...u,
		className: e("ui-main-aside", l),
		children: /* @__PURE__ */ i("div", {
			className: "ui-main-aside-grid",
			children: [/* @__PURE__ */ r("div", { children: a }), /* @__PURE__ */ r("aside", {
				className: s ? "ui-main-aside-divider" : void 0,
				children: o
			})]
		})
	});
}
//#endregion
export { a as MainAsideLayout };
