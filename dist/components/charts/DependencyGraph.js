import { cn as e } from "../../lib/cn.js";
import { toneClasses as t } from "../../lib/tones.js";
import { Text as n } from "../ui/Text.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/charts/DependencyGraph.tsx
var a = 176, o = 52, s = 68, c = 8;
function l(e, t, n) {
	let r = 0;
	for (; e[r] > t;) r++;
	return e[r] = n, r;
}
function u(e) {
	return 8 + e * 3;
}
function d(e, t) {
	let n = e.flat(), r = Array.from({ length: t }, () => []), i = e.map(() => 64);
	for (let e of n) for (let t of e.parents) {
		let { column: n, row: a } = t.from;
		if (e.column === n + 1) continue;
		let o = r[Math.max(a, e.row)];
		t.lane = l(o, n, e.column);
		let s = 2 * u(t.lane) + 6;
		i[n] = Math.max(i[n], s), i[e.column - 1] = Math.max(i[e.column - 1], s);
	}
	let s = 0, c = r.map((e) => {
		let t = s + Math.max(16, (e.length + 1) * 4);
		return s = t + o, t;
	}), d = 4;
	return e.forEach((t, n) => {
		for (let e of t) e.left = d, e.top = c[e.row];
		d += a + (n < e.length - 1 ? i[n] : 0);
	}), {
		items: n,
		size: {
			width: d + 4,
			height: s + 4
		},
		compact: !0
	};
}
function f(e) {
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
	let r = t.filter((e) => !e.remaining), i = [], o = [], u = 0, f = 0;
	for (; r.length;) {
		f = Math.max(f, r.length);
		for (let [e, t] of r.entries()) {
			t.column = i.length, t.row = e;
			for (let e of t.parents) {
				if (u > s) break;
				let n = e.from.column;
				if (t.column === n + 1) continue;
				let r = l(o, n, t.column);
				u = Math.max(u, r * c), e.lane = r;
			}
		}
		i.push(r), r = r.flatMap((e) => e.children.filter((e) => --e.remaining === 0));
	}
	let p = (e) => (f - e.length) * s / 2, m = i.some((e) => p(e) + u > s);
	if (m) return d(i, f);
	let h = a + Math.max(64, 32 + u * 2);
	i.forEach((e, t) => {
		let n = 16 + u + p(e);
		e.forEach((e, r) => {
			e.left = t * h + 4, e.top = n + r * s;
		});
	});
	let g = {
		width: (i.length - 1) * h + a + 8,
		height: f * s + 4 + u
	};
	return {
		items: i.flat(),
		size: g,
		compact: m
	};
}
function p(e, t, n, i) {
	let s = e.left + a, l = e.top + o / 2, d = t.left - 2, f = t.top + o / 2, p = (s + d) / 2, m = `C${p} ${l} ${p} ${f} ${d} ${f}`;
	if (i !== void 0) {
		let r = n ? u(i) : 12 + i * c, a = n ? Math.max(e.top, t.top) - (i + 1) * 4 : 5 + i * c;
		m = `H${s + r} V${a} H${d - r} V${f} H${d}`;
	}
	return /* @__PURE__ */ r("path", { d: `M${s} ${l} ${m} m-6 -4 l6 4 -6 4` }, e.node.id);
}
function m({ nodes: s, label: c, onSelect: l }) {
	let { items: u, size: d, compact: m } = f(s);
	return u.length !== s.length || !u.length ? null : /* @__PURE__ */ r("div", {
		role: "group",
		"aria-label": c,
		tabIndex: 0,
		className: "min-w-0 overflow-x-auto",
		children: /* @__PURE__ */ i("div", {
			className: "relative mx-auto",
			style: d,
			children: [/* @__PURE__ */ r("svg", {
				"aria-hidden": "true",
				...d,
				fill: "none",
				stroke: "var(--text-tertiary)",
				strokeWidth: 1.5,
				children: u.map((e) => e.parents.map(({ from: t, lane: n }) => p(t, e, m, n)))
			}), u.map(({ node: s, parents: c, left: u, top: d }) => {
				let { id: f, label: p, description: m, icon: h, selectable: g } = s, _ = l && g !== !1 ? () => l(f) : void 0, v = _ ? "button" : "div", y = t(s.tone ?? "neutral"), b = c.map(({ from: e }) => e.node.label).join(", ");
				return /* @__PURE__ */ i(v, {
					type: _ ? "button" : void 0,
					onClick: _,
					style: {
						left: u,
						top: d,
						width: a,
						height: o
					},
					className: e("absolute flex items-center gap-2 rounded-md border px-3 text-left", y.soft, y.border, _ && "hover:border-border-strong focus-visible:outline-2 focus-visible:outline-accent"),
					children: [
						h,
						/* @__PURE__ */ i("span", {
							className: "flex min-w-0 flex-col",
							title: [p, m].filter(Boolean).join(" · "),
							children: [/* @__PURE__ */ r("span", {
								className: "truncate text-xs font-medium",
								children: p
							}), m && /* @__PURE__ */ r(n, {
								size: "2xs",
								tone: "secondary",
								wrap: "truncate",
								children: m
							})]
						}),
						b && /* @__PURE__ */ i("span", {
							className: "sr-only",
							children: ["Depends on ", b]
						})
					]
				}, f);
			})]
		})
	});
}
//#endregion
export { m as DependencyGraph };
