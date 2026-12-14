import { resolveChartColor as e } from "./chartUtils.js";
import { Text as t } from "../ui/Text.js";
import { LegendContext as n, useLegendState as r } from "./legend.js";
import { LegendKeys as i } from "./LegendKeys.js";
import { Stack as a } from "../ui/Stack.js";
import { Inline as o } from "../ui/Inline.js";
import { isValidElement as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/charts/ChartLegend.tsx
function u({ segments: u, children: d, preserveDomain: f, "aria-label": p }) {
	let m = r(u, "isolate", f), h = s(d) ? d.props["aria-label"] : void 0;
	return d == null ? /* @__PURE__ */ c(o, {
		gap: 3,
		wrap: !0,
		children: u.map(({ key: n, label: r, color: i, opacity: a }) => /* @__PURE__ */ l(o, {
			align: "center",
			gap: 1,
			children: [/* @__PURE__ */ c("span", {
				"aria-hidden": "true",
				className: "h-2 w-2 rounded-sm",
				style: {
					backgroundColor: e(i),
					opacity: a
				}
			}), /* @__PURE__ */ c(t, {
				size: "2xs",
				tone: "secondary",
				children: r
			})]
		}, n))
	}) : /* @__PURE__ */ c(n.Provider, {
		value: m,
		children: /* @__PURE__ */ l(a, {
			gap: 2,
			children: [/* @__PURE__ */ c(i, {
				legend: m,
				label: p ?? (h ?? "Chart") + " series"
			}), d]
		})
	});
}
//#endregion
export { u as ChartLegend };
