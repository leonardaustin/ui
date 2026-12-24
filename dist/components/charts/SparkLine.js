import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { svgState as r } from "./ChartState.js";
import { clamp as i } from "../../lib/math.js";
import { checkChartName as a, checkChartTone as o } from "./chartUtils.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/charts/SparkLine.tsx
function l({ loading: l, emptyMessage: u, tone: d, data: f, width: p = 60, height: m = 20, minValue: h, maxValue: g, strokeWidth: _ = 1.5, padding: v = 1, area: y = !1, areaOpacity: b = .15, "aria-label": x, className: S, ref: C, ...w }) {
	let T = w["aria-hidden"] === !0 || w["aria-hidden"] === "true";
	if (t("SparkLine", S), a("SparkLine", x, T), o("SparkLine", d), l || f.length < 2) return r({
		loading: l,
		emptyMessage: u
	}, T ? void 0 : x, m, /* @__PURE__ */ s("svg", {
		...w,
		ref: C,
		width: p,
		className: e("inline-flex", S),
		"aria-hidden": T
	}), !1);
	let E = n({ tone: d }), D = Math.max(1, p), O = Math.max(1, m), k = Math.max(0, Math.min(v, O / 2, D / 2)), A = h ?? Math.min(...f), j = g ?? Math.max(...f), M = Math.min(A, j), N = Math.max(A, j), P = N - M, F = Math.max(1, D - k * 2), I = Math.max(1, O - k * 2), L = f.map((e, t) => ({
		x: k + t / (f.length - 1) * F,
		y: P === 0 ? O / 2 : k + I - (i(e, M, N) - M) / P * I
	})), R = L.map(({ x: e, y: t }) => `${e},${t}`).join(" "), z = L.length > 0 ? [
		`${L[0].x},${O - k}`,
		...L.map(({ x: e, y: t }) => `${e},${t}`),
		`${L[L.length - 1].x},${O - k}`
	].join(" ") : "";
	return /* @__PURE__ */ c("svg", {
		ref: C,
		...w,
		width: D,
		height: O,
		viewBox: `0 0 ${D} ${O}`,
		className: e("inline-block", S),
		role: "img",
		"aria-label": T ? void 0 : x,
		children: [y && /* @__PURE__ */ s("polygon", {
			points: z,
			fill: E,
			opacity: b
		}), /* @__PURE__ */ s("polyline", {
			points: R,
			fill: "none",
			stroke: E,
			strokeWidth: _,
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})]
	});
}
//#endregion
export { l as SparkLine };
