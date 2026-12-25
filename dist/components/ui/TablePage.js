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
function b({ title: b, titleRef: x, description: S, crumbs: C, showTitle: w, status: T, primaryAction: E, tabs: D, metrics: O, mobileSize: k, toolbar: A, table: j, detail: M, ...N }) {
	t("TablePage", N.className);
	let P = n();
	a("TablePage", "P1", {
		title: b,
		table: j
	}), e(i() !== "card", "TablePage:card", "[ui/TablePage] Render TablePage outside Card (P1). See RULEBOOK.md#p1.");
	let F = j?.selection?.selected.size ?? 0, I = j?.selection && j.bulkActions?.length ? j.bulkActions : void 0, L = _(null), R = !!F && !!I;
	if (g(() => {
		let e = L.current;
		R && e?.contains(e.ownerDocument.activeElement) && e.nextElementSibling?.querySelector("button:enabled, a[href]")?.focus();
	}, [R]), !j) return null;
	let z = j.caption === void 0 ? { "aria-label": j["aria-label"] ?? b } : { caption: j.caption }, B = d(A), V = D?.length ? void 0 : E, H = A || V, U = /* @__PURE__ */ v(r, {
		value: "table-page",
		children: /* @__PURE__ */ y(p, {
			direction: "row",
			...N,
			children: [/* @__PURE__ */ y(p.Main, {
				padded: !0,
				children: [/* @__PURE__ */ v("div", {
					className: w || S || D?.length || O || H || R ? "shrink-0 mb-4" : "shrink-0",
					children: /* @__PURE__ */ y(h, {
						title: b,
						width: "full",
						titleRef: x,
						description: S,
						crumbs: C,
						showTitle: w,
						status: T,
						primaryAction: D?.length ? E : void 0,
						tabs: D,
						children: [O && /* @__PURE__ */ v(u, { ...O }), (H || I) && /* @__PURE__ */ y("div", { children: [H && /* @__PURE__ */ v(f, {
							...A,
							primaryAction: V,
							ref: L,
							hidden: R
						}), I && /* @__PURE__ */ v(o, {
							count: F,
							actions: I,
							onClear: () => j.selection?.onChange(/* @__PURE__ */ new Set())
						})] })]
					})
				}), /* @__PURE__ */ v(s, {
					...j,
					...z,
					filtered: j.filtered ?? !!B,
					emptyFiltered: j.emptyFiltered ?? B,
					bulkActions: void 0
				})]
			}), M && /* @__PURE__ */ v(l, { ...M })]
		})
	});
	return /* @__PURE__ */ v(c, {
		value: 1,
		children: k || j.variant === "log" ? /* @__PURE__ */ v(m, {
			size: P,
			mobileSize: k ?? "comfortable",
			children: U
		}) : U
	});
}
//#endregion
export { b as TablePage };
