import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { resolveChartColor as r } from "../../lib/seriesColors.js";
import { chartState as i } from "./ChartState.js";
import { getPositiveValue as a } from "./chartUtils.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/charts/BarList.tsx
function c({ "aria-label": c, data: l, tone: u, layout: d = "stacked", valueFormatter: f = String, loading: p, emptyMessage: m, className: h, ...g }) {
	if (n("BarList", h), t(!!c?.trim(), "BarList:label", "[ui/BarList] Name the ranking with aria-label (G1). See RULEBOOK.md#g1."), t(u !== void 0, "BarList:tone", "[ui/BarList] Set a tone for the ranked measure (G2). See RULEBOOK.md#g2."), t(Array.isArray(l), "BarList:data", "[ui/BarList] Provide data for the ranking (G5). See RULEBOOK.md#g5."), p || !l?.length) return /* @__PURE__ */ o("ol", {
		...g,
		className: h,
		children: /* @__PURE__ */ o("li", { children: i({
			loading: p,
			emptyMessage: m
		}, c) })
	});
	let _ = [...l].sort((e, t) => t.value - e.value), v = a(_[0].value) || 1, y = r({ tone: u });
	return /* @__PURE__ */ o("ol", {
		...g,
		"aria-label": c,
		className: e("gap-3 text-xs", d === "inline" ? "ui-bar-list-inline" : "flex flex-col", h),
		children: _.map(({ label: e, value: t }, n) => /* @__PURE__ */ s("li", { children: [/* @__PURE__ */ s("div", {
			className: "flex justify-between gap-2",
			children: [/* @__PURE__ */ o("span", {
				className: "truncate",
				children: e
			}), /* @__PURE__ */ o("span", {
				className: "font-mono",
				children: f(t)
			})]
		}), /* @__PURE__ */ o("div", {
			"aria-hidden": "true",
			className: "mt-1 h-2 rounded-md bg-bg-secondary",
			children: /* @__PURE__ */ o("div", {
				className: "h-full rounded-md",
				style: {
					backgroundColor: y,
					width: `${100 * a(t) / v}%`
				}
			})
		})] }, n))
	});
}
//#endregion
export { c as BarList };
