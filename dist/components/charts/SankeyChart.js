import { formatCompactValue as e, resolveChartColor as t } from "./chartUtils.js";
import { fitText as n, palette as r, usePlot as i } from "./plot.js";
import { PlotEmpty as a, PlotTip as o } from "./PlotElements.js";
import { useId as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/charts/SankeyChart.tsx
function u(e, n, i, a, o) {
	let s = (e, t = 0) => ({
		level: e,
		incoming: t,
		outgoing: t,
		x: 0,
		y: 0,
		h: 0
	}), c = n.map((e, n) => ({
		...s(0),
		name: e,
		color: t(o?.[e] ?? r[n % r.length]),
		remaining: 0,
		connections: [],
		inOffset: 0,
		outOffset: 0
	})), l = new Map(c.map((e) => [e.name, e]));
	for (let t of e) {
		let e = l.get(t.source), n = l.get(t.target);
		e.connections.push(t), n.connections.push(t), e.outgoing += t.value, n.incoming += t.value, n.remaining++;
	}
	let u = c.filter((e) => !e.remaining);
	for (let e of u) for (let t of e.connections) {
		if (t.source !== e.name) continue;
		let n = l.get(t.target);
		n.level = Math.max(n.level, e.level + 1), --n.remaining === 0 && u.push(n);
	}
	if (u.length !== c.length) return null;
	let d = c.reduce((e, t) => Math.max(e, t.level), 0), f = Array.from({ length: d + 1 }, () => []);
	for (let e of c) f[e.level].push(e);
	let p = e.map((e, t) => {
		let n = l.get(e.source), r = l.get(e.target), i = [];
		for (let t = n.level + 1; t < r.level; t++) {
			let n = s(t, e.value);
			f[t].push(n), i.push(n);
		}
		return {
			source: n,
			target: r,
			lanes: i,
			index: t
		};
	}), m = Math.min(18, a / (2 * Math.max(...f.map((e) => e.length)))), h = (e) => Math.max(e.incoming, e.outgoing), g = (e) => e.reduce((e, t) => e + h(t), 0), _ = Math.min(...f.map((e) => (a - (e.length - 1) * m) / g(e))), v = (i - 9) / d;
	for (let e of f) {
		let t = (a - g(e) * _ - (e.length - 1) * m) / 2;
		for (let n of e) n.x = n.level * v, n.y = t, n.h = h(n) * _, t += n.h + m;
	}
	p.sort((e, t) => Number(e.lanes.length > 0) - Number(t.lanes.length > 0));
	let y = p.map(({ source: t, target: n, lanes: r, index: i }) => {
		let a = e[i].value * _, o = t.y + t.outOffset + a / 2, s = n.y + n.inOffset + a / 2;
		t.outOffset += a, n.inOffset += a;
		let c = [
			o,
			...r.map((e) => e.y + a / 2),
			s
		], l = (c.length - 1) / 2, u = `M${t.x + 9} ${o}`;
		for (let [e, t] of [...r, n].entries()) {
			let r = t.x - (v - 9) / 2;
			u += ` C${r} ${c[e]} ${r} ${c[e + 1]} ${t.x} ${c[e + 1]}`, t !== n && (u += ` H${t.x + 9}`);
		}
		return {
			d: u,
			index: i,
			source: t,
			target: n,
			thickness: a,
			x: (t.x + 9 + n.x) / 2,
			y: (c[Math.floor(l)] + c[Math.ceil(l)]) / 2
		};
	});
	return y.sort((e, t) => e.index - t.index), {
		nodes: c,
		paths: y,
		stride: v,
		levels: d
	};
}
function d({ links: r, columnLabels: d, nodeColors: f, valueFormatter: p = e, ...m }) {
	let h = s(), g = r.filter((e) => e.value > 0 && Number.isFinite(e.value)), _ = Array.from(new Set(g.flatMap((e) => [e.source, e.target]))), v = i([..._, ...g], "Sankey chart", m);
	if (!g.length) return /* @__PURE__ */ c("svg", {
		...v.svg,
		children: /* @__PURE__ */ c(a, {})
	});
	let y = d?.length ? 24 : 0, b = u(g, _, v.width, v.height - y, f);
	if (!b) return /* @__PURE__ */ c("svg", {
		...v.svg,
		role: "img",
		tabIndex: void 0,
		children: /* @__PURE__ */ c(a, { message: "Flows contain a cycle" })
	});
	let { nodes: x, paths: S, stride: C, levels: w } = b, T = v.active, E = T === null ? void 0 : x[T], D = T === null ? void 0 : S[T - x.length], O = (e, t) => (100 * e / t).toFixed(1) + "%", k = (e) => [...e.incoming === e.outgoing ? [e.name + " · " + p(e.incoming)] : [
		e.name,
		...e.incoming ? ["Incoming · " + p(e.incoming)] : [],
		...e.outgoing ? ["Outgoing · " + p(e.outgoing)] : []
	], ...e.connections.map((t) => {
		let n = t.source === e.name;
		return (n ? "To " + t.target : "From " + t.source) + " · " + p(t.value) + " (" + O(t.value, n ? e.outgoing : e.incoming) + ")";
	})], A = (e) => {
		let { source: t, target: n } = S[e], { value: r } = g[e];
		return [
			t.name + " → " + n.name,
			p(r),
			O(r, t.outgoing) + " of " + t.name + " outflow",
			O(r, n.incoming) + " of " + n.name + " inflow"
		];
	};
	return /* @__PURE__ */ l("svg", {
		...v.svg,
		children: [
			/* @__PURE__ */ c("defs", { children: S.map(({ source: e, target: t }, n) => /* @__PURE__ */ l("linearGradient", {
				id: h + "-" + n,
				gradientUnits: "userSpaceOnUse",
				x1: e.x,
				x2: t.x,
				y1: 0,
				y2: 0,
				children: [/* @__PURE__ */ c("stop", {
					offset: "0%",
					stopColor: e.color
				}), /* @__PURE__ */ c("stop", {
					offset: "100%",
					stopColor: t.color
				})]
			}, n)) }),
			d?.slice(0, w + 1).map((e, t) => /* @__PURE__ */ c("text", {
				x: t === 0 ? 0 : t === w ? v.width : C * t + 4.5,
				y: 12,
				textAnchor: t === 0 ? "start" : t === w ? "end" : "middle",
				fill: "var(--text-secondary)",
				fontSize: 11,
				fontWeight: 500,
				children: n(e, C * .62)
			}, t)),
			/* @__PURE__ */ l("g", {
				transform: `translate(0 ${y})`,
				children: [S.map((e, n) => {
					let r = D === e || E === e.source || E === e.target, i = g[n].color;
					return /* @__PURE__ */ c("g", {
						...v.option(x.length + n, A(n).join(", ")),
						children: /* @__PURE__ */ c("path", {
							d: e.d,
							stroke: i ? t(i) : `url(#${h}-${n})`,
							fill: "none",
							strokeWidth: e.thickness,
							strokeOpacity: T === null ? .34 : r ? .68 : .08
						})
					}, n);
				}), x.map((e, t) => {
					let r = e.level === w, i = r ? "end" : "start", a = e.x + (r ? -6 : 15), o = e.y + e.h / 2, s = p(Math.max(e.incoming, e.outgoing)), u = e.h >= 32, d = u ? e.name : e.name + " · " + s;
					return /* @__PURE__ */ l("g", {
						...v.option(t, k(e).join(", ")),
						children: [/* @__PURE__ */ c("rect", {
							x: e.x,
							y: e.y,
							width: 9,
							height: e.h,
							rx: 2,
							fill: e.color
						}), e.h >= 10 && /* @__PURE__ */ l("g", {
							textAnchor: i,
							fontSize: 11,
							fill: "var(--text-primary)",
							paintOrder: "stroke",
							stroke: "var(--bg-card)",
							strokeWidth: 3,
							strokeLinejoin: "round",
							children: [/* @__PURE__ */ c("text", {
								x: a,
								y: o + (u ? -3 : 4),
								fontWeight: 600,
								children: n(d, (C - 24) / 2)
							}), u && /* @__PURE__ */ c("text", {
								x: a,
								y: o + 11,
								children: n(s, (C - 24) / 2)
							})]
						})]
					}, e.name);
				})]
			}),
			E && /* @__PURE__ */ c(o, {
				plot: v,
				x: E.x + 4.5,
				y: y + E.y + E.h / 2,
				lines: k(E)
			}),
			D && T !== null && /* @__PURE__ */ c(o, {
				plot: v,
				x: D.x,
				y: y + D.y,
				lines: A(T - x.length)
			})
		]
	});
}
//#endregion
export { d as SankeyChart };
