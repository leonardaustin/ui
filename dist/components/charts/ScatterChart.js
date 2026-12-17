import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { checkAxes as t } from "./chartUtils.js";
import { useChartLegend as n } from "./legend.js";
import { axes as r, extent as i, tickFormatter as a, ticks as o, usePlot as s } from "./plot.js";
import { PlotAxes as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/ScatterChart.tsx
function f({ data: f, xScale: p = "linear", maxBubbleRadius: m = 20, sizeFormatter: h = (e) => "Size · " + e, xFormatter: g, yFormatter: _, tone: v, xLabel: y, yLabel: b, ...x }) {
	t("ScatterChart", y, b);
	let S = n(), C = f.filter((e) => Number.isFinite(e.x) && (p === "linear" || e.x > 0) && Number.isFinite(e.y) && (e.size === void 0 || Number.isFinite(e.size) && e.size > 0)), w = /* @__PURE__ */ new Map();
	for (let { group: e } of C) e !== void 0 && !w.has(e) && w.set(e, w.size);
	let T = (t) => t.tone ? e(t) : (t.group === void 0 ? void 0 : S?.byKey.get(t.group))?.color ?? e({ tone: v }, t.group === void 0 ? void 0 : w.get(t.group)), E = C.filter((e) => e.group === void 0 || !S?.hidden.has(e.group)), D = E.map((e, t) => t).sort((e, t) => E[e].x - E[t].x || E[e].y - E[t].y), O = s(E, "ScatterChart", x, {
		first: D[0],
		move(e, t) {
			return D[D.indexOf(e) + t] ?? e;
		}
	});
	if (O.state) return O.state;
	let k = (e) => p === "log" ? Math.log10(e) : e, A = S?.preserveDomain ? C : E, [j, M] = i(A.map((e) => k(e.x))), [N, P] = i(A.map((e) => e.y)), F = C.reduce((e, t) => Math.max(e, t.size ?? 0), 0), I = F ? Math.min(Math.max(1, m), O.height / 6, O.width / 9) : 4, L = o(j, M).map((e) => p === "log" ? 10 ** e : e), R = o(N, P, O.height < 125 ? 2 : 4), z = r(O.width, O.height, L.map(g ?? a(L)), R, _ ?? a(R), I + 1, {
		xLabel: y,
		yLabel: b
	}), B = (e) => z.x((k(e.x) - j) / (M - j)), V = (e) => [
		...e.label ? [e.label] : [],
		(g ?? String)(e.x) + " · " + (_ ?? String)(e.y),
		...e.size === void 0 ? [] : [h(e.size)]
	], H = O.active === null ? null : E[O.active];
	return /* @__PURE__ */ d("svg", {
		...O.svg,
		children: [
			(y || b) && /* @__PURE__ */ u("desc", { children: [y, b].filter(Boolean).join(" · ") }),
			/* @__PURE__ */ u(c, { scale: z }),
			E.map((e, t) => {
				let n = e.group === void 0 ? void 0 : S?.byKey.get(e.group), r = T(e);
				return /* @__PURE__ */ u("g", {
					...O.option(t, V(e).join(", ")),
					className: "transition-opacity duration-[100ms]",
					opacity: n && S?.dimmed(n.key) ? .15 : n?.opacity,
					children: /* @__PURE__ */ u("circle", {
						...n && S?.markProps(n.key),
						cx: B(e),
						cy: z.y(e.y),
						r: e.size === void 0 ? 4 : I * Math.sqrt(e.size / F),
						fill: r,
						fillOpacity: H === e ? 1 : .55,
						stroke: H === e ? "var(--text-primary)" : r
					})
				}, t);
			}),
			H && /* @__PURE__ */ u(l, {
				plot: O,
				x: B(H),
				y: z.y(H.y),
				lines: V(H),
				colors: [T(H)]
			})
		]
	});
}
//#endregion
export { f as ScatterChart };
