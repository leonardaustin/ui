import { useClassNameWarning as e } from "../../lib/dev.js";
import { resolveChartColor as t } from "../../lib/seriesColors.js";
import { LegendContext as n, useLegendState as r } from "./legend.js";
import { Text as i } from "../ui/Text.js";
import { LegendKeys as a } from "./LegendKeys.js";
import { InternalStack as o } from "../ui/Stack.js";
import { InternalInline as s } from "../ui/Inline.js";
import { isValidElement as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/charts/ChartLegend.tsx
function d({ segments: d, children: f, preserveDomain: p, "aria-label": m, className: h, ...g }) {
	e("ChartLegend", h);
	let _ = c(f) ? f.props : void 0, v = _?.series ?? _?.segments ?? [_?.bar, _?.line], y = d.map((e, n) => {
		let r = v.findIndex((t) => t?.key === e.key), i = v[r], a = i?.tone ? i : e.tone ? e : _ ?? e;
		return {
			...e,
			color: t(a, r < 0 ? n : r)
		};
	}), b = r(y, "isolate", p);
	return f == null ? /* @__PURE__ */ l(s, {
		...g,
		className: h,
		gap: 3,
		wrap: !0,
		role: m ? "group" : void 0,
		"aria-label": m,
		children: y.map(({ key: e, label: t, color: n, opacity: r }) => /* @__PURE__ */ u(s, {
			align: "center",
			gap: 1,
			children: [/* @__PURE__ */ l("span", {
				"aria-hidden": "true",
				className: "h-2 w-2 rounded-sm",
				style: {
					backgroundColor: n,
					opacity: r
				}
			}), /* @__PURE__ */ l(i, {
				size: "2xs",
				tone: "secondary",
				children: t
			})]
		}, e))
	}) : /* @__PURE__ */ l(n.Provider, {
		value: b,
		children: /* @__PURE__ */ u(o, {
			...g,
			className: h,
			gap: 2,
			children: [/* @__PURE__ */ l(a, {
				legend: b,
				label: m ?? (_?.["aria-label"] ?? "Chart") + " series"
			}), f]
		})
	});
}
//#endregion
export { d as ChartLegend };
