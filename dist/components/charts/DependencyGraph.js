import { cn as e } from "../../lib/cn.js";
import { toneClasses as t } from "../../lib/tones.js";
import { Text as n } from "../ui/Text.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/charts/DependencyGraph.tsx
var a = 176, o = 52, s = 68, c = 8;
function l(e) {
	let t = e.map((e) => ({
		node: e,
		parents: [],
		children: [],
		column: 0,
		remaining: 0,
		left: 0,
		top: 0
	})), n = new Map(t.map((e) => [e.node.id, e]));
	for (let e of t) for (let t of e.node.dependsOn) {
		let r = n.get(t);
		r && (r.children.push(e), e.parents.push({ from: r }), e.remaining++);
	}
	let r = t.filter((e) => !e.remaining), i = [], o = [], l = 0;
	for (; r.length;) {
		l = Math.max(l, r.length);
		for (let e of r) {
			e.column = i.length;
			for (let t of e.parents) {
				let n = t.from.column;
				if (e.column === n + 1) continue;
				let r = 0;
				for (; o[r] > n;) r++;
				o[r] = e.column, t.lane = r;
			}
		}
		i.push(r), r = r.flatMap((e) => e.children.filter((e) => --e.remaining === 0));
	}
	let u = Math.max(0, o.length - 1) * c, d = a + Math.max(64, 32 + u * 2);
	i.forEach((e, t) => e.forEach((n, r) => {
		n.left = t * d + 4, n.top = (r + (l - e.length) / 2) * s + 16 + u;
	}));
	let f = {
		width: (i.length - 1) * d + a + 8,
		height: l * s + 4 + u
	};
	return {
		items: i.flat(),
		size: f
	};
}
function u(e, t, n) {
	let i = e.left + a, s = e.top + o / 2, l = t.left - 2, u = t.top + o / 2, d = (i + l) / 2, f = (n ?? 0) * c, p = 12 + f;
	return /* @__PURE__ */ r("path", { d: `M${i} ${s} ${n === void 0 ? `C${d} ${s} ${d} ${u} ${l} ${u}` : `H${i + p} V${5 + f} H${l - p} V${u} H${l}`} m-6 -4 l6 4 -6 4` }, e.node.id);
}
function d({ nodes: s, label: c, onSelect: d }) {
	let { items: f, size: p } = l(s);
	return f.length !== s.length || !f.length ? null : /* @__PURE__ */ r("div", {
		role: "group",
		"aria-label": c,
		tabIndex: 0,
		className: "min-w-0 overflow-x-auto",
		children: /* @__PURE__ */ i("div", {
			className: "relative mx-auto",
			style: p,
			children: [/* @__PURE__ */ r("svg", {
				"aria-hidden": "true",
				...p,
				fill: "none",
				stroke: "var(--text-tertiary)",
				strokeWidth: 1.5,
				children: f.map((e) => e.parents.map(({ from: t, lane: n }) => u(t, e, n)))
			}), f.map(({ node: s, parents: c, left: l, top: u }) => {
				let { id: f, label: p, description: m, icon: h, selectable: g } = s, _ = d && g !== !1 ? () => d(f) : void 0, v = _ ? "button" : "div", y = t(s.tone ?? "neutral"), b = c.map(({ from: e }) => e.node.label).join(", ");
				return /* @__PURE__ */ i(v, {
					type: _ ? "button" : void 0,
					onClick: _,
					style: {
						left: l,
						top: u,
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
export { d as DependencyGraph };
