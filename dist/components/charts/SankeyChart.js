import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { formatCompactValue as t } from "./chartUtils.js";
import { fitText as n, usePlot as r } from "./plot.js";
import { PlotTip as i } from "./PlotElements.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/charts/SankeyChart.tsx
function c(t, n, r, i, a) {
	let o = (e, t = 0) => ({
		level: e,
		incoming: t,
		outgoing: t,
		x: 0,
		y: 0,
		h: 0
	}), s = n.map((t, n) => ({
		...o(0),
		name: t,
		color: e({ tone: a?.[t] }, n),
		remaining: 0,
		connections: [],
		inOffset: 0,
		outOffset: 0
	})), c = new Map(s.map((e) => [e.name, e]));
	for (let e of t) {
		let t = c.get(e.source), n = c.get(e.target);
		t.connections.push(e), n.connections.push(e), t.outgoing += e.value, n.incoming += e.value, n.remaining++;
	}
	let l = s.filter((e) => !e.remaining);
	for (let e of l) for (let t of e.connections) {
		if (t.source !== e.name) continue;
		let n = c.get(t.target);
		n.level = Math.max(n.level, e.level + 1), --n.remaining === 0 && l.push(n);
	}
	if (l.length !== s.length) return null;
	let u = s.reduce((e, t) => Math.max(e, t.level), 0), d = Array.from({ length: u + 1 }, () => []);
	for (let e of s) d[e.level].push(e);
	let f = t.map((e, t) => {
		let n = c.get(e.source), r = c.get(e.target), i = [];
		for (let t = n.level + 1; t < r.level; t++) {
			let n = o(t, e.value);
			d[t].push(n), i.push(n);
		}
		return {
			source: n,
			target: r,
			lanes: i,
			index: t
		};
	}), p = Math.min(18, i / (2 * Math.max(...d.map((e) => e.length)))), m = (e) => Math.max(e.incoming, e.outgoing), h = (e) => e.reduce((e, t) => e + m(t), 0), g = Math.min(...d.map((e) => (i - (e.length - 1) * p) / h(e))), _ = (r - 9) / u;
	for (let e of d) {
		let t = (i - h(e) * g - (e.length - 1) * p) / 2;
		for (let n of e) n.x = n.level * _, n.y = t, n.h = m(n) * g, t += n.h + p;
	}
	f.sort((e, t) => Number(e.lanes.length > 0) - Number(t.lanes.length > 0));
	let v = f.map(({ source: e, target: n, lanes: r, index: i }) => {
		let a = t[i].value * g, o = e.y + e.outOffset + a / 2, s = n.y + n.inOffset + a / 2;
		e.outOffset += a, n.inOffset += a;
		let c = [
			o,
			...r.map((e) => e.y + a / 2),
			s
		], l = (c.length - 1) / 2, u = `M${e.x + 9} ${o}`;
		for (let [e, t] of [...r, n].entries()) {
			let r = t.x - (_ - 9) / 2;
			u += ` C${r} ${c[e]} ${r} ${c[e + 1]} ${t.x} ${c[e + 1]}`, t !== n && (u += ` H${t.x + 9}`);
		}
		return {
			d: u,
			index: i,
			source: e,
			target: n,
			thickness: a,
			x: (e.x + 9 + n.x) / 2,
			y: (c[Math.floor(l)] + c[Math.ceil(l)]) / 2
		};
	});
	return v.sort((e, t) => e.index - t.index), {
		nodes: s,
		paths: v,
		stride: _,
		levels: u
	};
}
function l({ links: l, columnLabels: u, nodeTones: d, valueFormatter: f = t, ...p }) {
	let m = a(), h = l.filter((e) => e.value > 0 && Number.isFinite(e.value)), g = Array.from(new Set(h.flatMap((e) => [e.source, e.target]))), _ = r([...g, ...h], "SankeyChart", p);
	if (_.state) return _.state;
	let v = u?.length ? 24 : 0, y = c(h, g, _.width, _.height - v, d);
	if (!y) return _.empty("Flows contain a cycle");
	let { nodes: b, paths: x, stride: S, levels: C } = y, w = (t) => h[t].tone ? e(h[t]) : "url(#" + m + "-" + t + ")", T = _.active, E = T === null ? void 0 : b[T], D = T === null ? void 0 : x[T - b.length], O = (e, t) => (100 * e / t).toFixed(1) + "%", k = (e) => [...e.incoming === e.outgoing ? [e.name + " · " + f(e.incoming)] : [
		e.name,
		...e.incoming ? ["Incoming · " + f(e.incoming)] : [],
		...e.outgoing ? ["Outgoing · " + f(e.outgoing)] : []
	], ...e.connections.map((t) => {
		let n = t.source === e.name;
		return (n ? "To " + t.target : "From " + t.source) + " · " + f(t.value) + " (" + O(t.value, n ? e.outgoing : e.incoming) + ")";
	})], A = (e) => {
		let { source: t, target: n } = x[e], { value: r } = h[e];
		return [
			t.name + " → " + n.name,
			f(r),
			O(r, t.outgoing) + " of " + t.name + " outflow",
			O(r, n.incoming) + " of " + n.name + " inflow"
		];
	};
	return /* @__PURE__ */ s("svg", {
		..._.svg,
		children: [
			/* @__PURE__ */ o("defs", { children: x.map(({ source: e, target: t }, n) => /* @__PURE__ */ s("linearGradient", {
				id: m + "-" + n,
				gradientUnits: "userSpaceOnUse",
				x1: e.x,
				x2: t.x,
				y1: 0,
				y2: 0,
				children: [/* @__PURE__ */ o("stop", {
					offset: "0%",
					stopColor: e.color
				}), /* @__PURE__ */ o("stop", {
					offset: "100%",
					stopColor: t.color
				})]
			}, n)) }),
			u?.slice(0, C + 1).map((e, t) => /* @__PURE__ */ o("text", {
				x: t === 0 ? 0 : t === C ? _.width : S * t + 4.5,
				y: 12,
				textAnchor: t === 0 ? "start" : t === C ? "end" : "middle",
				fill: "var(--text-secondary)",
				fontSize: 11,
				fontWeight: 500,
				children: n(e, S * .62)
			}, t)),
			/* @__PURE__ */ s("g", {
				transform: `translate(0 ${v})`,
				children: [x.map((e, t) => {
					let n = D === e || E === e.source || E === e.target;
					return /* @__PURE__ */ o("g", {
						..._.option(b.length + t, A(t).join(", ")),
						children: /* @__PURE__ */ o("path", {
							d: e.d,
							stroke: w(t),
							fill: "none",
							strokeWidth: e.thickness,
							strokeOpacity: T === null ? .34 : n ? .68 : .08
						})
					}, t);
				}), b.map((e, t) => {
					let r = e.level === C, i = r ? "end" : "start", a = e.x + (r ? -6 : 15), c = e.y + e.h / 2, l = f(Math.max(e.incoming, e.outgoing)), u = e.h >= 32, d = u ? e.name : e.name + " · " + l;
					return /* @__PURE__ */ s("g", {
						..._.option(t, k(e).join(", ")),
						children: [/* @__PURE__ */ o("rect", {
							x: e.x,
							y: e.y,
							width: 9,
							height: e.h,
							rx: 2,
							fill: e.color
						}), e.h >= 10 && /* @__PURE__ */ s("g", {
							textAnchor: i,
							fontSize: 11,
							fill: "var(--text-primary)",
							paintOrder: "stroke",
							stroke: "var(--bg-card)",
							strokeWidth: 3,
							strokeLinejoin: "round",
							children: [/* @__PURE__ */ o("text", {
								x: a,
								y: c + (u ? -3 : 4),
								fontWeight: 600,
								children: n(d, (S - 24) / 2)
							}), u && /* @__PURE__ */ o("text", {
								x: a,
								y: c + 11,
								children: n(l, (S - 24) / 2)
							})]
						})]
					}, e.name);
				})]
			}),
			E && /* @__PURE__ */ o(i, {
				plot: _,
				x: E.x + 4.5,
				y: v + E.y + E.h / 2,
				lines: k(E),
				colors: [E.color]
			}),
			D && T !== null && /* @__PURE__ */ o(i, {
				plot: _,
				x: D.x,
				y: v + D.y,
				lines: A(T - b.length),
				colors: [w(T - b.length)]
			})
		]
	});
}
//#endregion
export { l as SankeyChart };
