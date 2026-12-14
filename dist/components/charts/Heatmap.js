import { cn as e } from "../../lib/cn.js";
import { Table as t, TableBody as n, TableCell as r, TableHead as i, TableHeaderCell as a, TableRow as o } from "../tables/Table.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/charts/Heatmap.tsx
function l(e) {
	let t = 0;
	for (let n of e) if (n !== void 0) for (let e of n) t = Math.max(t, e ?? 0);
	return t;
}
function u({ caption: u, rowLabels: d, columnLabels: f, values: p, rowHeading: m, max: h, valueLabel: g, missingLabel: _ = "Unavailable", className: v, ...y }) {
	let b = h ?? l(p);
	return /* @__PURE__ */ c("figure", {
		...y,
		className: e("min-w-0", v),
		children: [/* @__PURE__ */ c(t, {
			caption: u,
			className: "ui-heatmap",
			wrapperProps: {
				role: "region",
				tabIndex: 0,
				"aria-label": u
			},
			children: [/* @__PURE__ */ s(i, { children: /* @__PURE__ */ c(o, { children: [m ? /* @__PURE__ */ s(a, { children: m }) : /* @__PURE__ */ s("td", {}), f.map((e, t) => /* @__PURE__ */ s(a, { children: e }, t))] }) }), /* @__PURE__ */ s(n, { children: d.map((e, t) => /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(a, {
				scope: "row",
				children: e
			}), f.map((n, i) => {
				let a = p[t]?.[i], o = a == null ? _ : g?.(a, e, n) ?? String(a);
				return /* @__PURE__ */ s(r, {
					"data-intensity": a == null ? "missing" : a <= 0 ? 0 : Math.min(4, Math.ceil(4 * a / b)),
					"aria-label": o,
					title: o,
					children: a ?? "—"
				}, i);
			})] }, t)) })]
		}), /* @__PURE__ */ c("figcaption", {
			className: "text-xs text-text-secondary",
			children: [
				"Colour scale from 0 to ",
				b,
				"."
			]
		})]
	});
}
//#endregion
export { u as Heatmap };
