import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { resolveChartColor as r } from "../../lib/seriesColors.js";
import { chartState as i } from "./ChartState.js";
import { getPositiveValue as a } from "./chartUtils.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/charts/BarList.tsx
function c({ "aria-label": c, data: l, tone: u, valueFormatter: d = String, loading: f, emptyMessage: p, className: m, ...h }) {
	if (n("BarList", m), t(!!c?.trim(), "BarList:label", "[ui/BarList] Name the ranking with aria-label (G1). See RULEBOOK.md#g1."), t(u !== void 0, "BarList:tone", "[ui/BarList] Set a tone for the ranked measure (G2). See RULEBOOK.md#g2."), t(Array.isArray(l), "BarList:data", "[ui/BarList] Provide data for the ranking (G5). See RULEBOOK.md#g5."), f || !l?.length) return /* @__PURE__ */ o("ol", {
		...h,
		className: m,
		children: /* @__PURE__ */ o("li", { children: i({
			loading: f,
			emptyMessage: p
		}, c) })
	});
	let g = [...l].sort((e, t) => t.value - e.value), _ = a(g[0].value) || 1, v = r({ tone: u });
	return /* @__PURE__ */ o("ol", {
		...h,
		"aria-label": c,
		className: e("flex flex-col gap-3 text-xs", m),
		children: g.map(({ label: e, value: t }, n) => /* @__PURE__ */ s("li", { children: [/* @__PURE__ */ s("div", {
			className: "flex justify-between gap-2",
			children: [/* @__PURE__ */ o("span", {
				className: "truncate",
				children: e
			}), /* @__PURE__ */ o("span", {
				className: "font-mono",
				children: d(t)
			})]
		}), /* @__PURE__ */ o("div", {
			"aria-hidden": "true",
			className: "mt-1 h-2 rounded-md bg-bg-secondary",
			children: /* @__PURE__ */ o("div", {
				className: "h-full rounded-md",
				style: {
					backgroundColor: v,
					width: `${100 * a(t) / _}%`
				}
			})
		})] }, n))
	});
}
//#endregion
export { c as BarList };
