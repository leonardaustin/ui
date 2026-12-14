import { estimateTooltipWidth as e, getSvgTooltipPosition as t } from "./chartUtils.js";
import { fitText as n } from "./plot.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/charts/PlotElements.tsx
function a({ scale: e }) {
	return /* @__PURE__ */ i("g", {
		"aria-hidden": "true",
		fill: "var(--text-tertiary)",
		fontSize: 10,
		children: [e.yTicks.map(({ y: t, label: n }, a) => /* @__PURE__ */ i("g", { children: [/* @__PURE__ */ r("line", {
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
		})] }, a)), e.xTicks.map(({ x: t, label: n }, i) => /* @__PURE__ */ r("text", {
			x: t,
			y: e.labelY,
			textAnchor: "middle",
			children: n
		}, i))]
	});
}
function o({ plot: a, x: o, y: s, lines: c }) {
	let l = t(o, s, {
		boundsWidth: a.width,
		boundsHeight: a.height,
		width: e(c, { paddingX: 28 }),
		height: c.length * 16 + 12,
		margin: 2
	});
	return /* @__PURE__ */ i("g", {
		"aria-hidden": "true",
		pointerEvents: "none",
		transform: `translate(${l.x} ${l.y})`,
		children: [/* @__PURE__ */ r("rect", {
			width: l.width,
			height: l.height,
			rx: 5,
			fill: "var(--bg-card)",
			stroke: "var(--border-strong)"
		}), c.slice(0, Math.floor((l.height - 8) / 16)).map((e, t) => /* @__PURE__ */ r("text", {
			x: 10,
			y: 18 + t * 16,
			fontSize: 11,
			fontWeight: t ? 400 : 600,
			fill: "var(--text-primary)",
			children: n(e, l.width - 20)
		}, t))]
	});
}
function s({ message: e = "No data" }) {
	return /* @__PURE__ */ r("text", {
		x: "50%",
		y: "50%",
		textAnchor: "middle",
		fontSize: 12,
		fill: "var(--text-secondary)",
		children: e
	});
}
//#endregion
export { a as PlotAxes, s as PlotEmpty, o as PlotTip };
