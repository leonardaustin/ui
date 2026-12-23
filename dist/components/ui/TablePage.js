import { devCheck as e, useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { SurfaceContext as r, useSurface as i } from "../../providers/SurfaceContext.js";
import { checkRequired as a } from "./checkRequired.js";
import { BulkBar as o } from "./BulkBar.js";
import { ResourceTable as s } from "../tables/ResourceTable.js";
import { HeadingLevelContext as c } from "../../providers/HeadingLevelContext.js";
import { DetailPanel as l } from "./DetailPanel.js";
import { MetricGrid as u } from "./MetricCard.js";
import { filteredEmpty as d } from "./filteredEmpty.js";
import { ToolbarBase as f } from "./Toolbar.js";
import { SplitPaneLayout as p } from "./SplitPaneLayout.js";
import { ControlSizeProvider as m } from "../../providers/ControlSizeProvider.js";
import { Page as h } from "./Page.js";
import { useLayoutEffect as g, useRef as _ } from "react";
import { jsx as v, jsxs as y } from "react/jsx-runtime";
//#region src/components/ui/TablePage.tsx
function b({ title: b, titleRef: x, crumbs: S, showTitle: C, status: w, primaryAction: T, tabs: E, metrics: D, mobileSize: O, toolbar: k, table: A, detail: j, ...M }) {
	t("TablePage", M.className);
	let N = n();
	a("TablePage", "P1", {
		title: b,
		table: A
	}), e(i() !== "card", "TablePage:card", "[ui/TablePage] Render TablePage outside Card (P1). See RULEBOOK.md#p1.");
	let P = A?.selection?.selected.size ?? 0, F = A?.selection && A.bulkActions?.length ? A.bulkActions : void 0, I = _(null), L = !!P && !!F;
	if (g(() => {
		let e = I.current;
		L && e?.contains(e.ownerDocument.activeElement) && e.nextElementSibling?.querySelector("button:enabled, a[href]")?.focus();
	}, [L]), !A) return null;
	let R = A.caption === void 0 ? { "aria-label": A["aria-label"] ?? b } : { caption: A.caption }, z = d(k), B = E?.length ? void 0 : T, V = k || B, H = /* @__PURE__ */ v(r, {
		value: "table-page",
		children: /* @__PURE__ */ y(p, {
			direction: "row",
			...M,
			children: [/* @__PURE__ */ y(p.Main, {
				padded: !0,
				children: [/* @__PURE__ */ v("div", {
					className: C || E?.length || D || V || L ? "shrink-0 mb-4" : "shrink-0",
					children: /* @__PURE__ */ y(h, {
						title: b,
						width: "full",
						titleRef: x,
						crumbs: S,
						showTitle: C,
						status: w,
						primaryAction: E?.length ? T : void 0,
						tabs: E,
						children: [D && /* @__PURE__ */ v(u, { ...D }), (V || F) && /* @__PURE__ */ y("div", { children: [V && /* @__PURE__ */ v(f, {
							...k,
							primaryAction: B,
							ref: I,
							hidden: L
						}), F && /* @__PURE__ */ v(o, {
							count: P,
							actions: F,
							onClear: () => A.selection?.onChange(/* @__PURE__ */ new Set())
						})] })]
					})
				}), /* @__PURE__ */ v(s, {
					...A,
					...R,
					filtered: A.filtered ?? !!z,
					emptyFiltered: A.emptyFiltered ?? z,
					bulkActions: void 0
				})]
			}), j && /* @__PURE__ */ v(l, { ...j })]
		})
	});
	return /* @__PURE__ */ v(c, {
		value: 1,
		children: O || A.variant === "log" ? /* @__PURE__ */ v(m, {
			size: N,
			mobileSize: O ?? "comfortable",
			children: H
		}) : H
	});
}
//#endregion
export { b as TablePage };
