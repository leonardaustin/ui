import { resolveChartColor as e } from "./chartUtils.js";
import { useChartLegend as t } from "./legend.js";
import { axes as n, extent as r, tickFormatter as i, ticks as a, usePlot as o } from "./plot.js";
import { PlotAxes as s, PlotEmpty as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/ScatterChart.tsx
function f({ data: f, xScale: p = "linear", maxBubbleRadius: m = 20, sizeFormatter: h = (e) => "Size · " + e, xFormatter: g, yFormatter: _, ...v }) {
	let y = t(), b = f.filter((e) => Number.isFinite(e.x) && (p === "linear" || e.x > 0) && Number.isFinite(e.y) && (e.size === void 0 || Number.isFinite(e.size) && e.size > 0)), x = b.filter((e) => e.group === void 0 || !y?.hidden.has(e.group)), S = x.map((e, t) => t).sort((e, t) => x[e].x - x[t].x || x[e].y - x[t].y), C = o(x, "Scatter chart", v, {
		first: S[0],
		move(e, t) {
			return S[S.indexOf(e) + t] ?? e;
		}
	});
	if (!x.length) return /* @__PURE__ */ u("svg", {
		...C.svg,
		children: /* @__PURE__ */ u(c, {})
	});
	let w = (e) => p === "log" ? Math.log10(e) : e, T = y?.preserveDomain ? b : x, [E, D] = r(T.map((e) => w(e.x))), [O, k] = r(T.map((e) => e.y)), A = b.reduce((e, t) => Math.max(e, t.size ?? 0), 0), j = A ? Math.min(Math.max(1, m), C.height / 6, C.width / 9) : 4, M = a(E, D).map((e) => p === "log" ? 10 ** e : e), N = a(O, k, C.height < 125 ? 2 : 4), P = n(C.width, C.height, M.map(g ?? i(M)), N, _ ?? i(N), j + 1), F = (e) => P.x((w(e.x) - E) / (D - E)), I = (e) => [
		...e.label ? [e.label] : [],
		(g ?? String)(e.x) + " · " + (_ ?? String)(e.y),
		...e.size === void 0 ? [] : [h(e.size)]
	], L = C.active === null ? null : x[C.active];
	return /* @__PURE__ */ d("svg", {
		...C.svg,
		children: [
			/* @__PURE__ */ u(s, { scale: P }),
			x.map((t, n) => {
				let r = y?.items.find((e) => e.key === t.group), i = e(t.color ?? r?.color);
				return /* @__PURE__ */ u("g", {
					...C.option(n, I(t).join(", ")),
					className: "transition-opacity duration-[100ms]",
					opacity: r && y?.dimmed(r.key) ? .15 : r?.opacity,
					children: /* @__PURE__ */ u("circle", {
						...r && y?.markProps(r.key),
						cx: F(t),
						cy: P.y(t.y),
						r: t.size === void 0 ? 4 : j * Math.sqrt(t.size / A),
						fill: i,
						fillOpacity: L === t ? 1 : .55,
						stroke: L === t ? "var(--text-primary)" : i
					})
				}, n);
			}),
			L && /* @__PURE__ */ u(l, {
				plot: C,
				x: F(L),
				y: P.y(L.y),
				lines: I(L)
			})
		]
	});
}
//#endregion
export { f as ScatterChart };
