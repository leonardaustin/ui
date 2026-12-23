import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { checkChartTone as t, formatCompactValue as n } from "./chartUtils.js";
import { axes as r, extent as i, tickFormatter as a, ticks as o, usePlot as s } from "./plot.js";
import { PlotAxes as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/Histogram.tsx
function f({ gridLines: f, data: p, bins: m, tone: h, valueFormatter: g, ..._ }) {
	t("Histogram", h);
	let v = p.filter(Number.isFinite), [y, b] = i(v), x = v.length ? m && Number.isFinite(m) ? Math.max(1, Math.floor(m)) : Math.min(40, Math.ceil(Math.sqrt(v.length))) : 0, S = x ? o(y, b, x) : [], C = S.map(g ?? a(S)), w = Array.from({ length: x }, (e, t) => ({
		index: t,
		count: 0
	}));
	for (let e of v) {
		let t = Math.min(x - 1, Math.floor((e - y) / (b - y) * x));
		t + 1 < x && e >= S[t + 1] ? t++ : t > 0 && e < S[t] && t--, w[t].count++;
	}
	let T = s(w, "Histogram", _);
	if (T.state) return T.state;
	let E = e({ tone: h }), D = w.reduce((e, t) => Math.max(e, t.count), 0), O = Math.min(D, T.height < 125 ? 2 : 4), k = r(T.width, T.height, C, o(0, Math.ceil(D / O) * O, O), n), A = (k.right - k.left) / x, j = (e) => [`[${C[e]}, ${C[e + 1]}${e === x - 1 ? "]" : ")"}`, w[e].count + (w[e].count === 1 ? " observation" : " observations")], M = T.active;
	return /* @__PURE__ */ d("svg", {
		...T.svg,
		children: [
			/* @__PURE__ */ u(c, {
				scale: k,
				gridLines: f
			}),
			w.map(({ index: e, count: t }) => /* @__PURE__ */ d("g", {
				...T.option(e, j(e).join(", ")),
				children: [/* @__PURE__ */ u("rect", {
					x: k.left + e * A,
					width: A,
					y: k.top,
					height: k.bottom - k.top,
					fill: "transparent"
				}), /* @__PURE__ */ u("rect", {
					x: k.left + e * A,
					width: A - Math.min(1, A * .1),
					y: k.y(t),
					height: k.bottom - k.y(t),
					fill: E,
					fillOpacity: M === e ? 1 : .75
				})]
			}, e)),
			M !== null && /* @__PURE__ */ u(l, {
				plot: T,
				x: k.left + (M + .5) * A,
				y: k.y(w[M].count),
				lines: j(M),
				colors: [E]
			})
		]
	});
}
//#endregion
export { f as Histogram };
