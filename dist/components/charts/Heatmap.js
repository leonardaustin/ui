import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { chartState as r } from "./ChartState.js";
import { checkChartName as i } from "./chartUtils.js";
import { InternalTable as a, InternalTableCell as o, TableBody as s, TableHead as c, TableHeaderCell as l, TableRow as u } from "../tables/Table.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/charts/Heatmap.tsx
function p(e) {
	let t = 0;
	for (let n of e) if (n !== void 0) for (let e of n) t = Math.max(t, e ?? 0);
	return t;
}
function m({ loading: m, emptyMessage: h, tone: g, caption: _, rowLabels: v, columnLabels: y, values: b, rowHeading: x, max: S, valueLabel: C, missingLabel: w = "Unavailable", className: T, ...E }) {
	if (t("Heatmap", T), i("Heatmap", E["aria-label"]), m || !b.length || !v.length || !y.length) return /* @__PURE__ */ d("figure", {
		...E,
		className: T,
		children: r({
			loading: m,
			emptyMessage: h
		}, E["aria-label"] ?? _)
	});
	let D = S ?? p(b);
	return /* @__PURE__ */ f("figure", {
		...E,
		style: g && g !== "accent" ? { "--accent": n({ tone: g }) } : void 0,
		className: e("min-w-0", T),
		children: [/* @__PURE__ */ f(a, {
			standalone: !0,
			striped: !1,
			caption: _,
			className: "ui-heatmap",
			scrollLabel: _,
			children: [/* @__PURE__ */ d(c, { children: /* @__PURE__ */ f(u, { children: [x ? /* @__PURE__ */ d(l, { children: x }) : /* @__PURE__ */ d("td", {}), y.map((e, t) => /* @__PURE__ */ d(l, {
				align: "center",
				children: e
			}, t))] }) }), /* @__PURE__ */ d(s, { children: v.map((e, t) => /* @__PURE__ */ f(u, { children: [/* @__PURE__ */ d(l, {
				scope: "row",
				children: e
			}), y.map((n, r) => {
				let i = b[t]?.[r], a = i == null ? w : C?.(i, e, n) ?? String(i);
				return /* @__PURE__ */ d(o, {
					"data-intensity": i == null ? "missing" : i <= 0 ? 0 : Math.min(4, Math.ceil(4 * i / D)),
					"aria-label": a,
					title: a,
					children: i ?? "—"
				}, r);
			})] }, t)) })]
		}), /* @__PURE__ */ f("figcaption", {
			className: "text-xs text-text-secondary",
			children: [
				"Colour scale from 0 to ",
				D,
				"."
			]
		})]
	});
}
//#endregion
export { m as Heatmap };
