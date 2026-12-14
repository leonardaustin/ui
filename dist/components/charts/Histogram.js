import { formatCompactValue as e, resolveChartColor as t } from "./chartUtils.js";
import { axes as n, extent as r, tickFormatter as i, ticks as a, usePlot as o } from "./plot.js";
import { PlotAxes as s, PlotEmpty as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/Histogram.tsx
function f({ data: f, bins: p, color: m, valueFormatter: h, ...g }) {
	let _ = f.filter(Number.isFinite), [v, y] = r(_), b = _.length ? p && Number.isFinite(p) ? Math.max(1, Math.floor(p)) : Math.min(40, Math.ceil(Math.sqrt(_.length))) : 0, x = b ? a(v, y, b) : [], S = x.map(h ?? i(x)), C = Array.from({ length: b }, (e, t) => ({
		index: t,
		count: 0
	}));
	for (let e of _) {
		let t = Math.min(b - 1, Math.floor((e - v) / (y - v) * b));
		t + 1 < b && e >= x[t + 1] ? t++ : t > 0 && e < x[t] && t--, C[t].count++;
	}
	let w = o(C, "Histogram", g);
	if (!_.length) return /* @__PURE__ */ u("svg", {
		...w.svg,
		children: /* @__PURE__ */ u(c, {})
	});
	let T = C.reduce((e, t) => Math.max(e, t.count), 0), E = Math.min(T, w.height < 125 ? 2 : 4), D = n(w.width, w.height, S, a(0, Math.ceil(T / E) * E, E), e), O = (D.right - D.left) / b, k = (e) => [`[${S[e]}, ${S[e + 1]}${e === b - 1 ? "]" : ")"}`, C[e].count + (C[e].count === 1 ? " observation" : " observations")], A = w.active;
	return /* @__PURE__ */ d("svg", {
		...w.svg,
		children: [
			/* @__PURE__ */ u(s, { scale: D }),
			C.map(({ index: e, count: n }) => /* @__PURE__ */ d("g", {
				...w.option(e, k(e).join(", ")),
				children: [/* @__PURE__ */ u("rect", {
					x: D.left + e * O,
					width: O,
					y: D.top,
					height: D.bottom - D.top,
					fill: "transparent"
				}), /* @__PURE__ */ u("rect", {
					x: D.left + e * O,
					width: O - Math.min(1, O * .1),
					y: D.y(n),
					height: D.bottom - D.y(n),
					fill: t(m),
					fillOpacity: A === e ? 1 : .75
				})]
			}, e)),
			A !== null && /* @__PURE__ */ u(l, {
				plot: w,
				x: D.left + (A + .5) * O,
				y: D.y(C[A].count),
				lines: k(A)
			})
		]
	});
}
//#endregion
export { f as Histogram };
