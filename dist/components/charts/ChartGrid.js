import { jsx as e, jsxs as t } from "react/jsx-runtime";
//#region src/components/charts/ChartGrid.tsx
function n({ gridLines: n, left: r, right: i, top: a, bottom: o, x: s, y: c }) {
	return n === "none" ? null : /* @__PURE__ */ t("g", {
		"aria-hidden": "true",
		pointerEvents: "none",
		stroke: "var(--border)",
		children: [n !== "vertical" && c.map((t, n) => /* @__PURE__ */ e("line", {
			x1: r,
			x2: i,
			y1: t,
			y2: t
		}, n)), n !== "horizontal" && s.map((t, n) => /* @__PURE__ */ e("line", {
			x1: t,
			x2: t,
			y1: a,
			y2: o
		}, n))]
	});
}
function r({ min: r = 0, max: i, format: a, gridLines: o, ...s }) {
	let c = s.bottom - s.top;
	if (o === void 0) {
		let t = s.top + c / 2;
		return /* @__PURE__ */ e("line", {
			x1: s.left,
			y1: t,
			x2: s.right,
			y2: t,
			stroke: "var(--border)",
			strokeDasharray: "3 3",
			opacity: .5,
			pointerEvents: "none"
		});
	}
	let l = i - r, u = l > 1 && Number.isInteger(r) && Number.isInteger(i), d = Math.min(4, Math.floor(c / 22), u ? l : Infinity), f = [];
	if (o === "horizontal" || o === "both") {
		let e = new Set([a(r), a(i)]);
		for (let t = 1; t < d; t++) {
			let n = r + t / d * l, i = u ? Math.round(n) : Number(n.toPrecision(12)), o = a(i);
			e.has(o) || (e.add(o), f.push({
				y: s.bottom - (i - r) / l * c,
				label: o
			}));
		}
	}
	return /* @__PURE__ */ t("g", {
		"aria-hidden": "true",
		pointerEvents: "none",
		textAnchor: "end",
		dominantBaseline: "central",
		fill: "var(--text-tertiary)",
		fontSize: 10,
		children: [/* @__PURE__ */ e(n, {
			gridLines: o,
			...s,
			y: f.map((e) => e.y)
		}), f.map(({ label: t, y: n }) => /* @__PURE__ */ e("text", {
			x: s.left - 8,
			y: n,
			children: t
		}, t))]
	});
}
//#endregion
export { n as ChartGrid, r as ValueGrid };
