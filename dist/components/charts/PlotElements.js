import { ChartGrid as e } from "./ChartGrid.js";
import { estimateTooltipWidth as t, getSvgTooltipPosition as n } from "./chartUtils.js";
import { fitText as r } from "./plot.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/charts/PlotElements.tsx
function o(e) {
	let t = new Set([e[0]?.label, e.at(-1)?.label]);
	return e.filter(({ label: n }, r) => r === 0 ? !0 : r === e.length - 1 ? n !== e[0].label : t.has(n) ? !1 : (t.add(n), !0));
}
function s({ scale: t, gridLines: n }) {
	let s = n ? o(t.yTicks) : t.yTicks, c = n ? o(t.xTicks) : t.xTicks, l = (t.left + t.right) / 2;
	return /* @__PURE__ */ a("g", {
		"aria-hidden": "true",
		fill: "var(--text-tertiary)",
		fontSize: 10,
		children: [
			[t.yLabel, t.xLabel].map((e, n) => e && /* @__PURE__ */ i("text", {
				x: l,
				y: n ? t.labelY + 16 : 12,
				textAnchor: "middle",
				fill: "var(--text-secondary)",
				children: r(e, t.right - t.left, 10)
			}, n)),
			n && /* @__PURE__ */ i(e, {
				gridLines: n,
				left: t.left,
				right: t.right,
				top: t.top,
				bottom: t.bottom,
				x: c.map((e) => e.x),
				y: s.slice(1).map((e) => e.y)
			}),
			s.map(({ y: e, label: r }, o) => /* @__PURE__ */ a("g", { children: [(n === void 0 || o === 0) && /* @__PURE__ */ i("line", {
				x1: t.left,
				x2: t.right,
				y1: e,
				y2: e,
				stroke: "var(--border)",
				strokeDasharray: o ? "3 4" : void 0
			}), /* @__PURE__ */ i("text", {
				x: t.left - 8,
				y: e + 3,
				textAnchor: "end",
				children: r
			})] }, o)),
			c.map(({ x: e, label: n }, r) => /* @__PURE__ */ i("text", {
				x: e,
				y: t.labelY,
				textAnchor: "middle",
				children: n
			}, r))
		]
	});
}
function c({ plot: e, x: o, y: s, lines: c, colors: l = [] }) {
	let u = n(o, s, {
		boundsWidth: e.width,
		boundsHeight: e.height,
		width: t(c, { paddingX: 38 }),
		height: c.length * 16 + 12,
		margin: 2
	});
	return /* @__PURE__ */ a("g", {
		"aria-hidden": "true",
		pointerEvents: "none",
		transform: `translate(${u.x} ${u.y})`,
		children: [/* @__PURE__ */ i("rect", {
			width: u.width,
			height: u.height,
			rx: 5,
			fill: "var(--bg-card)",
			stroke: "var(--border-strong)"
		}), c.slice(0, Math.floor((u.height - 8) / 16)).map((e, t) => /* @__PURE__ */ a("g", { children: [l[t] && /* @__PURE__ */ i("rect", {
			x: 9,
			y: 12 + t * 16,
			width: 7,
			height: 7,
			rx: 1,
			fill: l[t]
		}), /* @__PURE__ */ i("text", {
			x: l[t] ? 22 : 10,
			y: 18 + t * 16,
			fontSize: 11,
			fontWeight: t ? 400 : 600,
			fill: "var(--text-primary)",
			children: r(e, u.width - (l[t] ? 32 : 20))
		})] }, t))]
	});
}
//#endregion
export { s as PlotAxes, c as PlotTip };
