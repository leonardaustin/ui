import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { checkAxes as t } from "./chartUtils.js";
import { useChartLegend as n } from "./legend.js";
import { axes as r, extent as i, tickFormatter as a, ticks as o, usePlot as s } from "./plot.js";
import { PlotAxes as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/ScatterChart.tsx
function f({ gridLines: f, data: p, xScale: m = "linear", maxBubbleRadius: h = 20, sizeFormatter: g = (e) => "Size · " + e, xFormatter: _, yFormatter: v, tone: y, xLabel: b, yLabel: x, ...S }) {
	t("ScatterChart", b, x);
	let C = n(), w = p.filter((e) => Number.isFinite(e.x) && (m === "linear" || e.x > 0) && Number.isFinite(e.y) && (e.size === void 0 || Number.isFinite(e.size) && e.size > 0)), T = /* @__PURE__ */ new Map();
	for (let { group: e } of w) e !== void 0 && !T.has(e) && T.set(e, T.size);
	let E = (t) => t.tone ? e(t) : (t.group === void 0 ? void 0 : C?.byKey.get(t.group))?.color ?? e({ tone: y }, t.group === void 0 ? void 0 : T.get(t.group)), D = w.filter((e) => e.group === void 0 || !C?.hidden.has(e.group)), O = D.map((e, t) => t).sort((e, t) => D[e].x - D[t].x || D[e].y - D[t].y), k = s(D, "ScatterChart", S, {
		first: O[0],
		move(e, t) {
			return O[O.indexOf(e) + t] ?? e;
		}
	});
	if (k.state) return k.state;
	let A = (e) => m === "log" ? Math.log10(e) : e, j = C?.preserveDomain ? w : D, [M, N] = i(j.map((e) => A(e.x))), [P, F] = i(j.map((e) => e.y)), I = w.reduce((e, t) => Math.max(e, t.size ?? 0), 0), L = I ? Math.min(Math.max(1, h), k.height / 6, k.width / 9) : 4, R = o(M, N).map((e) => m === "log" ? 10 ** e : e), z = o(P, F, k.height < 125 ? 2 : 4), B = r(k.width, k.height, R.map(_ ?? a(R)), z, v ?? a(z), L + 1, {
		xLabel: b,
		yLabel: x
	}), V = (e) => B.x((A(e.x) - M) / (N - M)), H = (e) => [
		...e.label ? [e.label] : [],
		(_ ?? String)(e.x) + " · " + (v ?? String)(e.y),
		...e.size === void 0 ? [] : [g(e.size)]
	], U = k.active === null ? null : D[k.active];
	return /* @__PURE__ */ d("svg", {
		...k.svg,
		children: [
			(b || x) && /* @__PURE__ */ u("desc", { children: [b, x].filter(Boolean).join(" · ") }),
			/* @__PURE__ */ u(c, {
				scale: B,
				gridLines: f
			}),
			D.map((e, t) => {
				let n = e.group === void 0 ? void 0 : C?.byKey.get(e.group), r = E(e);
				return /* @__PURE__ */ u("g", {
					...k.option(t, H(e).join(", ")),
					className: "transition-opacity duration-[100ms]",
					opacity: n && C?.dimmed(n.key) ? .15 : n?.opacity,
					children: /* @__PURE__ */ u("circle", {
						...n && C?.markProps(n.key),
						cx: V(e),
						cy: B.y(e.y),
						r: e.size === void 0 ? 4 : L * Math.sqrt(e.size / I),
						fill: r,
						fillOpacity: U === e ? 1 : .55,
						stroke: U === e ? "var(--text-primary)" : r
					})
				}, t);
			}),
			U && /* @__PURE__ */ u(l, {
				plot: k,
				x: V(U),
				y: B.y(U.y),
				lines: H(U),
				colors: [E(U)]
			})
		]
	});
}
//#endregion
export { f as ScatterChart };
