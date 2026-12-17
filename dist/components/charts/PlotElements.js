import { estimateTooltipWidth as e, getSvgTooltipPosition as t } from "./chartUtils.js";
import { fitText as n } from "./plot.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/charts/PlotElements.tsx
function a({ scale: e }) {
	let t = (e.left + e.right) / 2;
	return /* @__PURE__ */ i("g", {
		"aria-hidden": "true",
		fill: "var(--text-tertiary)",
		fontSize: 10,
		children: [
			[e.yLabel, e.xLabel].map((i, a) => i && /* @__PURE__ */ r("text", {
				x: t,
				y: a ? e.labelY + 16 : 12,
				textAnchor: "middle",
				fill: "var(--text-secondary)",
				children: n(i, e.right - e.left, 10)
			}, a)),
			e.yTicks.map(({ y: t, label: n }, a) => /* @__PURE__ */ i("g", { children: [/* @__PURE__ */ r("line", {
				x1: e.left,
				x2: e.right,
				y1: t,
				y2: t,
				stroke: "var(--border)",
				strokeDasharray: a ? "3 4" : void 0
			}), /* @__PURE__ */ r("text", {
				x: e.left - 8,
				y: t + 3,
				textAnchor: "end",
				children: n
			})] }, a)),
			e.xTicks.map(({ x: t, label: n }, i) => /* @__PURE__ */ r("text", {
				x: t,
				y: e.labelY,
				textAnchor: "middle",
				children: n
			}, i))
		]
	});
}
function o({ plot: a, x: o, y: s, lines: c, colors: l = [] }) {
	let u = t(o, s, {
		boundsWidth: a.width,
		boundsHeight: a.height,
		width: e(c, { paddingX: 38 }),
		height: c.length * 16 + 12,
		margin: 2
	});
	return /* @__PURE__ */ i("g", {
		"aria-hidden": "true",
		pointerEvents: "none",
		transform: `translate(${u.x} ${u.y})`,
		children: [/* @__PURE__ */ r("rect", {
			width: u.width,
			height: u.height,
			rx: 5,
			fill: "var(--bg-card)",
			stroke: "var(--border-strong)"
		}), c.slice(0, Math.floor((u.height - 8) / 16)).map((e, t) => /* @__PURE__ */ i("g", { children: [l[t] && /* @__PURE__ */ r("rect", {
			x: 9,
			y: 12 + t * 16,
			width: 7,
			height: 7,
			rx: 1,
			fill: l[t]
		}), /* @__PURE__ */ r("text", {
			x: l[t] ? 22 : 10,
			y: 18 + t * 16,
			fontSize: 11,
			fontWeight: t ? 400 : 600,
			fill: "var(--text-primary)",
			children: n(e, u.width - (l[t] ? 32 : 20))
		})] }, t))]
	});
}
//#endregion
export { a as PlotAxes, o as PlotTip };
