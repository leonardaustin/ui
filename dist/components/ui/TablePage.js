import { devCheck as e, useClassNameWarning as t } from "../../lib/dev.js";
import { SurfaceContext as n, useSurface as r } from "../../providers/SurfaceContext.js";
import { checkRequired as i } from "./checkRequired.js";
import { BulkBar as a } from "./BulkBar.js";
import { ResourceTable as o } from "../tables/ResourceTable.js";
import { HeadingLevelContext as s } from "../../providers/HeadingLevelContext.js";
import { DetailPanel as c } from "./DetailPanel.js";
import { SplitPaneLayout as l } from "./SplitPaneLayout.js";
import { Toolbar as u } from "./Toolbar.js";
import { Page as d } from "./Page.js";
import { useLayoutEffect as f, useRef as p } from "react";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
//#region src/components/ui/TablePage.tsx
function g({ title: g, description: _, primaryAction: v, tabs: y, toolbar: b, table: x, detail: S, ...C }) {
	t("TablePage", C.className), i("TablePage", "P1", {
		title: g,
		table: x
	}), e(r() !== "card", "TablePage:card", "[ui/TablePage] Render TablePage outside Card (P1). See RULEBOOK.md#p1.");
	let w = x?.selection?.selected.size ?? 0, T = x?.selection && x.bulkActions?.length ? x.bulkActions : void 0, E = p(null), D = !!w && !!T;
	if (f(() => {
		let e = E.current;
		D && e?.contains(e.ownerDocument.activeElement) && e.nextElementSibling?.querySelector("button:enabled, a[href]")?.focus();
	}, [D]), !x) return null;
	let O = x.caption === void 0 ? { "aria-label": x["aria-label"] ?? g } : { caption: x.caption };
	return /* @__PURE__ */ m(s, {
		value: 1,
		children: /* @__PURE__ */ m(n, {
			value: "table-page",
			children: /* @__PURE__ */ h(l, {
				direction: "row",
				...C,
				children: [/* @__PURE__ */ h(l.Main, { children: [/* @__PURE__ */ m("div", {
					className: "shrink-0 p-4 md:p-6",
					children: /* @__PURE__ */ m(d, {
						title: g,
						width: "full",
						description: _,
						primaryAction: v,
						tabs: y,
						children: (b || T) && /* @__PURE__ */ h("div", { children: [b && /* @__PURE__ */ m(u, {
							...b,
							ref: E,
							hidden: D
						}), T && /* @__PURE__ */ m(a, {
							count: w,
							actions: T
						})] })
					})
				}), /* @__PURE__ */ m(o, {
					...x,
					...O,
					bulkActions: void 0
				})] }), S && /* @__PURE__ */ m(c, { ...S })]
			})
		})
	});
}
//#endregion
export { g as TablePage };
