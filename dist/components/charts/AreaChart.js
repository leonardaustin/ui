import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { svgState as r } from "./ChartState.js";
import { checkChartName as i, checkChartTone as a, estimateTextWidth as o, estimateTooltipWidth as ee, formatCompactValue as s, getFittingLabelCount as c, getLabelIndices as te, getSvgTooltipPosition as ne } from "./chartUtils.js";
import { useChartSize as re } from "./useChartSize.js";
import { useId as ie, useMemo as ae, useState as oe } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/AreaChart.tsx
var f = {
	top: 16,
	right: 12,
	bottom: 28,
	left: 48
}, se = 600;
function ce(e) {
	return e === 0 ? 1 : Math.max(Math.abs(e) * .02, 1);
}
function p({ loading: p, emptyMessage: m, tone: h, data: g, height: le = 240, minValue: _, maxValue: v, startAtZero: y = !1, valueFormatter: b, tooltipValueFormatter: ue, xLabelCount: x = 5, "aria-label": S, className: C, onPointerMove: w, onPointerLeave: T, ref: E, ...D }) {
	t("AreaChart", C), i("AreaChart", S), a("AreaChart", h);
	let O = ie(), { rootRef: k, size: A } = re(E), [j, M] = oe(null), N = A?.width ?? se, P = Math.max(f.top + f.bottom + 1, le), F = A?.height ?? P, I = (e, t) => A && e && x > 0 ? Math.max(t, o(e) / 2 + 4) : t, L = I(g[0]?.date, f.left), de = I(g.at(-1)?.date, f.right), R = Math.max(1, N - L - de), z = Math.max(1, F - f.top - f.bottom), B = g.length > 0, V = g[0]?.value ?? 0, H = g[0]?.value ?? 0;
	for (let e of g) e.value < V && (V = e.value), e.value > H && (H = e.value);
	let U = _ ?? V, W = v ?? H;
	if (y && _ === void 0 && V >= 0 && (U = 0), U === W) {
		if (y || _ !== void 0 || v !== void 0) {
			let e = ce(H);
			_ === void 0 && (U = y && V >= 0 ? 0 : V >= 0 ? Math.max(0, V - e) : V - e), v === void 0 && (W = H + e);
		}
		U === W && (W = U + 1);
	}
	let fe = W - U, G = b ?? s, K = ue ?? b ?? ((e) => e.toLocaleString());
	function q(e) {
		return L + e / Math.max(g.length - 1, 1) * R;
	}
	function J(e) {
		return f.top + z - (e - U) / fe * z;
	}
	let pe = g.map((e, t) => `${q(t)},${J(e.value)}`).join(" "), me = B ? [
		`${q(0)},${f.top + z}`,
		...g.map((e, t) => `${q(t)},${J(e.value)}`),
		`${q(g.length - 1)},${f.top + z}`
	].join(" ") : "", he = ae(() => g.reduce((e, { date: t }) => Math.max(e, o(t)), 0), [g]), ge = A ? Math.min(x, c(g.length, R, he)) : x, _e = te(g.length, ge), Y = j === null ? void 0 : g[j], X = Y && j !== null ? {
		x: q(j),
		y: J(Y.value)
	} : null;
	function ve(e) {
		let t = e.currentTarget, n = t.getScreenCTM(), r;
		if (n) {
			let i = t.createSVGPoint();
			i.x = e.clientX, i.y = e.clientY, r = i.matrixTransform(n.inverse()).x;
		} else {
			let n = t.getBoundingClientRect();
			if (n.width <= 0) return;
			r = (e.clientX - n.left) / n.width * N;
		}
		let i = (r - L) / R, a = Math.round(i * (g.length - 1));
		M(Math.max(0, Math.min(g.length - 1, a)));
	}
	function Z() {
		M(null);
	}
	let Q = e("select-none", C);
	if (p || !g.length) return r({
		loading: p,
		emptyMessage: m
	}, S, P, /* @__PURE__ */ u("svg", {
		...D,
		ref: k,
		className: Q
	}));
	let $ = n({ tone: h });
	return /* @__PURE__ */ d("svg", {
		...D,
		ref: k,
		width: "100%",
		height: P,
		viewBox: `0 0 ${N} ${F}`,
		onPointerMove: (e) => {
			w?.(e), !e.defaultPrevented && ve(e);
		},
		onPointerLeave: (e) => {
			T?.(e), !e.defaultPrevented && Z();
		},
		className: Q,
		role: "img",
		"aria-label": S,
		children: [
			/* @__PURE__ */ u("defs", { children: /* @__PURE__ */ d("linearGradient", {
				id: O,
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ u("stop", {
					offset: "0%",
					stopColor: $,
					stopOpacity: .3
				}), /* @__PURE__ */ u("stop", {
					offset: "100%",
					stopColor: $,
					stopOpacity: 0
				})]
			}) }),
			/* @__PURE__ */ u("text", {
				x: L - 8,
				y: f.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: G(W)
			}),
			/* @__PURE__ */ u("text", {
				x: L - 8,
				y: f.top + z,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: G(U)
			}),
			/* @__PURE__ */ u("line", {
				x1: L,
				y1: f.top + z,
				x2: L + R,
				y2: f.top + z,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			B && /* @__PURE__ */ u("polygon", {
				points: me,
				fill: `url(#${O})`
			}),
			B && /* @__PURE__ */ u("polyline", {
				points: pe,
				fill: "none",
				stroke: $,
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			g.map((e, t) => /* @__PURE__ */ u("circle", {
				cx: q(t),
				cy: J(e.value),
				r: 8,
				fill: "transparent",
				tabIndex: 0,
				role: "button",
				"aria-label": `${e.date}: ${K(e.value)}`,
				onFocus: () => M(t),
				onBlur: Z
			}, `${e.date}-${t}-hit`)),
			_e.map((e) => /* @__PURE__ */ u("text", {
				x: q(e),
				y: F - 4,
				textAnchor: "middle",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: g[e].date
			}, `${g[e].date}-${e}`)),
			X && Y && /* @__PURE__ */ d(l, { children: [
				/* @__PURE__ */ u("line", {
					x1: X.x,
					y1: f.top,
					x2: X.x,
					y2: f.top + z,
					stroke: "var(--border-strong)",
					strokeWidth: 1,
					strokeDasharray: "3 3"
				}),
				/* @__PURE__ */ u("circle", {
					cx: X.x,
					cy: X.y,
					r: 4,
					fill: $,
					stroke: "var(--bg-secondary)",
					strokeWidth: 2
				}),
				(() => {
					let e = Y.date, t = K(Y.value), n = ne(X.x, X.y, {
						boundsHeight: F,
						boundsWidth: N,
						height: 28,
						offset: 10,
						width: ee([e, t], {
							maxWidth: 180,
							minWidth: 90
						})
					}), r = n.x + n.width / 2;
					return /* @__PURE__ */ d(l, { children: [
						/* @__PURE__ */ u("rect", {
							x: n.x,
							y: n.y,
							width: n.width,
							height: n.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: $,
							strokeWidth: 1
						}),
						/* @__PURE__ */ u("text", {
							x: r,
							y: n.y + 10,
							textAnchor: "middle",
							dominantBaseline: "central",
							fill: "var(--text-secondary)",
							fontSize: 9,
							children: e
						}),
						/* @__PURE__ */ u("text", {
							x: r,
							y: n.y + 22,
							textAnchor: "middle",
							dominantBaseline: "central",
							fill: "var(--text-primary)",
							fontSize: 11,
							fontWeight: 600,
							children: t
						})
					] });
				})()
			] })
		]
	});
}
//#endregion
export { p as AreaChart };
