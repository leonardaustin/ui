import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { toneClasses as n } from "../../lib/tones.js";
import { chartTone as r } from "../../lib/seriesColors.js";
import { chartState as i } from "./ChartState.js";
import { checkChartName as a } from "./chartUtils.js";
import { Text as o } from "../ui/Text.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/charts/DependencyGraph.tsx
var l = 176, u = 52, d = 68, f = 8;
function p(e, t, n) {
	let r = 0;
	for (; e[r] > t;) r++;
	return e[r] = n, r;
}
function m(e) {
	return 8 + e * 3;
}
function h(e, t) {
	let n = e.flat(), r = Array.from({ length: t }, () => []), i = e.map(() => 64);
	for (let e of n) for (let t of e.parents) {
		let { column: n, row: a } = t.from;
		if (e.column === n + 1) continue;
		let o = r[Math.max(a, e.row)];
		t.lane = p(o, n, e.column);
		let s = 2 * m(t.lane) + 6;
		i[n] = Math.max(i[n], s), i[e.column - 1] = Math.max(i[e.column - 1], s);
	}
	let a = 0, o = r.map((e) => {
		let t = a + Math.max(16, (e.length + 1) * 4);
		return a = t + u, t;
	}), s = 4;
	return e.forEach((t, n) => {
		for (let e of t) e.left = s, e.top = o[e.row];
		s += l + (n < e.length - 1 ? i[n] : 0);
	}), {
		items: n,
		size: {
			width: s + 4,
			height: a + 4
		},
		compact: !0
	};
}
function g(e) {
	let t = e.map((e) => ({
		node: e,
		parents: [],
		children: [],
		column: 0,
		row: 0,
		remaining: 0,
		left: 0,
		top: 0
	})), n = new Map(t.map((e) => [e.node.id, e]));
	for (let e of t) for (let t of e.node.dependsOn) {
		let r = n.get(t);
		r && (r.children.push(e), e.parents.push({ from: r }), e.remaining++);
	}
	let r = t.filter((e) => !e.remaining), i = [], a = [], o = 0, s = 0;
	for (; r.length;) {
		s = Math.max(s, r.length);
		for (let [e, t] of r.entries()) {
			t.column = i.length, t.row = e;
			for (let e of t.parents) {
				if (o > d) break;
				let n = e.from.column;
				if (t.column === n + 1) continue;
				let r = p(a, n, t.column);
				o = Math.max(o, r * f), e.lane = r;
			}
		}
		i.push(r), r = r.flatMap((e) => e.children.filter((e) => --e.remaining === 0));
	}
	let c = (e) => (s - e.length) * d / 2, u = i.some((e) => c(e) + o > d);
	if (u) return h(i, s);
	let m = l + Math.max(64, 32 + o * 2);
	i.forEach((e, t) => {
		let n = 16 + o + c(e);
		e.forEach((e, r) => {
			e.left = t * m + 4, e.top = n + r * d;
		});
	});
	let g = {
		width: (i.length - 1) * m + l + 8,
		height: s * d + 4 + o
	};
	return {
		items: i.flat(),
		size: g,
		compact: u
	};
}
function _(e, t, n, r) {
	let i = e.left + l, a = e.top + u / 2, o = t.left - 2, c = t.top + u / 2, d = (i + o) / 2, p = `C${d} ${a} ${d} ${c} ${o} ${c}`;
	if (r !== void 0) {
		let a = n ? m(r) : 12 + r * f, s = n ? Math.max(e.top, t.top) - (r + 1) * 4 : 5 + r * f;
		p = `H${i + a} V${s} H${o - a} V${c} H${o}`;
	}
	return /* @__PURE__ */ s("path", { d: `M${i} ${a} ${p} m-6 -4 l6 4 -6 4` }, e.node.id);
}
function v({ loading: d, emptyMessage: f, pattern: p, nodes: m, className: h, "aria-label": v, onSelect: y, ...b }) {
	if (t("DependencyGraph", h), a("DependencyGraph", v), d || !m.length) return i({
		loading: d,
		emptyMessage: f
	}, v);
	let { items: x, size: S, compact: C } = g(m);
	return x.length === m.length ? /* @__PURE__ */ s("div", {
		...b,
		role: "group",
		"aria-label": v,
		tabIndex: 0,
		className: e("min-w-0 overflow-x-auto", p === "dots" && "ui-dot-grid", h),
		children: /* @__PURE__ */ c("div", {
			className: "relative mx-auto",
			style: S,
			children: [/* @__PURE__ */ s("svg", {
				"aria-hidden": "true",
				...S,
				fill: "none",
				stroke: "var(--text-tertiary)",
				strokeWidth: 1.5,
				children: x.map((e) => e.parents.map(({ from: t, lane: n }) => _(t, e, C, n)))
			}), x.map(({ node: t, parents: i, left: a, top: d }) => {
				let { id: f, label: m, description: h, icon: g, selectable: _ } = t, v = y && _ !== !1 ? () => y(f) : void 0, b = v ? "button" : "div", x = n(r(t.tone ?? "neutral")), S = i.map(({ from: e }) => e.node.label).join(", ");
				return /* @__PURE__ */ c(b, {
					type: v ? "button" : void 0,
					onClick: v,
					style: {
						left: a,
						top: d,
						width: l,
						height: u
					},
					className: e("absolute flex items-center gap-2 rounded-md border px-3 text-left", x.soft, p === "dots" && "bg-bg-primary z-0", x.border, v && "hover:border-border-strong focus-visible:outline-2 focus-visible:outline-accent"),
					children: [
						p === "dots" && /* @__PURE__ */ s("span", {
							"aria-hidden": "true",
							className: e("absolute inset-0 rounded-md", x.fill),
							style: { zIndex: -1 }
						}),
						g,
						/* @__PURE__ */ c("span", {
							className: "flex min-w-0 flex-col",
							title: [m, h].filter(Boolean).join(" · "),
							children: [/* @__PURE__ */ s("span", {
								className: "truncate text-xs font-medium",
								children: m
							}), h && /* @__PURE__ */ s(o, {
								size: "2xs",
								tone: "secondary",
								wrap: "truncate",
								children: h
							})]
						}),
						S && /* @__PURE__ */ c("span", {
							className: "sr-only",
							children: ["Depends on ", S]
						})
					]
				}, f);
			})]
		})
	}) : null;
}
//#endregion
export { v as DependencyGraph };
