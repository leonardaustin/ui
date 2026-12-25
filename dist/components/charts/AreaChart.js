import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { ValueGrid as r } from "./ChartGrid.js";
import { svgState as i } from "./ChartState.js";
import { checkChartName as a, checkChartTone as ee, estimateTextWidth as o, estimateTooltipWidth as te, formatCompactValue as s, getFittingLabelCount as c, getLabelIndices as ne, getSvgTooltipPosition as re } from "./chartUtils.js";
import { useChartSize as ie } from "./useChartSize.js";
import { useId as ae, useMemo as l, useState as oe } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/charts/AreaChart.tsx
var p = {
	top: 16,
	right: 12,
	bottom: 28,
	left: 48
}, m = 600;
function se(e) {
	return e === 0 ? 1 : Math.max(Math.abs(e) * .02, 1);
}
function h({ gridLines: h, loading: g, emptyMessage: ce, tone: _, data: v, height: le = 240, minValue: y, maxValue: b, startAtZero: x = !1, valueFormatter: S, tooltipValueFormatter: ue, xLabelCount: C = 5, "aria-label": w, className: T, onPointerMove: de, onPointerLeave: fe, ref: pe, ...E }) {
	t("AreaChart", T), a("AreaChart", w), ee("AreaChart", _);
	let D = ae(), { rootRef: O, size: k } = ie(pe), [A, j] = oe(null), M = k?.width ?? m, N = Math.max(p.top + p.bottom + 1, le), P = k?.height ?? N, F = (e, t) => k && e && C > 0 ? Math.max(t, o(e) / 2 + 4) : t, I = F(v[0]?.date, p.left), me = F(v.at(-1)?.date, p.right), L = Math.max(1, M - I - me), R = Math.max(1, P - p.top - p.bottom), z = v.length > 0, B = v[0]?.value ?? 0, V = v[0]?.value ?? 0;
	for (let e of v) e.value < B && (B = e.value), e.value > V && (V = e.value);
	let H = y ?? B, U = b ?? V;
	if (x && y === void 0 && B >= 0 && (H = 0), H === U) {
		if (x || y !== void 0 || b !== void 0) {
			let e = se(V);
			y === void 0 && (H = x && B >= 0 ? 0 : B >= 0 ? Math.max(0, B - e) : B - e), b === void 0 && (U = V + e);
		}
		H === U && (U = H + 1);
	}
	let he = U - H, W = S ?? s, G = ue ?? S ?? ((e) => e.toLocaleString());
	function K(e) {
		return I + e / Math.max(v.length - 1, 1) * L;
	}
	function q(e) {
		return p.top + R - (e - H) / he * R;
	}
	let ge = v.map((e, t) => `${K(t)},${q(e.value)}`).join(" "), _e = z ? [
		`${K(0)},${p.top + R}`,
		...v.map((e, t) => `${K(t)},${q(e.value)}`),
		`${K(v.length - 1)},${p.top + R}`
	].join(" ") : "", ve = l(() => v.reduce((e, { date: t }) => Math.max(e, o(t)), 0), [v]), ye = k ? Math.min(C, c(v.length, L, ve)) : C, J = ne(v.length, ye), Y = A === null ? void 0 : v[A], X = Y && A !== null ? {
		x: K(A),
		y: q(Y.value)
	} : null;
	function be(e) {
		let t = e.currentTarget, n = t.getScreenCTM(), r;
		if (n) {
			let i = t.createSVGPoint();
			i.x = e.clientX, i.y = e.clientY, r = i.matrixTransform(n.inverse()).x;
		} else {
			let n = t.getBoundingClientRect();
			if (n.width <= 0) return;
			r = (e.clientX - n.left) / n.width * M;
		}
		let i = (r - I) / L, a = Math.round(i * (v.length - 1));
		j(Math.max(0, Math.min(v.length - 1, a)));
	}
	function Z() {
		j(null);
	}
	let Q = e("select-none", T);
	if (g || !v.length) return i({
		loading: g,
		emptyMessage: ce
	}, w, N, /* @__PURE__ */ d("svg", {
		...E,
		ref: O,
		className: Q
	}));
	let $ = n({ tone: _ });
	return /* @__PURE__ */ f("svg", {
		...E,
		ref: O,
		width: "100%",
		height: N,
		viewBox: `0 0 ${M} ${P}`,
		onPointerMove: (e) => {
			de?.(e), !e.defaultPrevented && be(e);
		},
		onPointerLeave: (e) => {
			fe?.(e), !e.defaultPrevented && Z();
		},
		className: Q,
		role: "img",
		"aria-label": w,
		children: [
			/* @__PURE__ */ d("defs", { children: /* @__PURE__ */ f("linearGradient", {
				id: D,
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ d("stop", {
					offset: "0%",
					stopColor: $,
					stopOpacity: .3
				}), /* @__PURE__ */ d("stop", {
					offset: "100%",
					stopColor: $,
					stopOpacity: 0
				})]
			}) }),
			/* @__PURE__ */ d("text", {
				x: I - 8,
				y: p.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: W(U)
			}),
			/* @__PURE__ */ d("text", {
				x: I - 8,
				y: p.top + R,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: W(H)
			}),
			/* @__PURE__ */ d("line", {
				x1: I,
				y1: p.top + R,
				x2: I + L,
				y2: p.top + R,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			h && /* @__PURE__ */ d(r, {
				gridLines: h,
				left: I,
				right: I + L,
				top: p.top,
				bottom: p.top + R,
				min: H,
				max: U,
				format: W,
				x: J.map(K)
			}),
			z && /* @__PURE__ */ d("polygon", {
				points: _e,
				fill: `url(#${D})`
			}),
			z && /* @__PURE__ */ d("polyline", {
				points: ge,
				fill: "none",
				stroke: $,
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			v.map((e, t) => /* @__PURE__ */ d("circle", {
				cx: K(t),
				cy: q(e.value),
				r: 8,
				fill: "transparent",
				tabIndex: 0,
				role: "button",
				"aria-label": `${e.date}: ${G(e.value)}`,
				onFocus: () => j(t),
				onBlur: Z
			}, `${e.date}-${t}-hit`)),
			J.map((e) => /* @__PURE__ */ d("text", {
				x: K(e),
				y: P - 4,
				textAnchor: "middle",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: v[e].date
			}, `${v[e].date}-${e}`)),
			X && Y && /* @__PURE__ */ f(u, { children: [
				/* @__PURE__ */ d("line", {
					x1: X.x,
					y1: p.top,
					x2: X.x,
					y2: p.top + R,
					stroke: "var(--border-strong)",
					strokeWidth: 1,
					strokeDasharray: "3 3"
				}),
				/* @__PURE__ */ d("circle", {
					cx: X.x,
					cy: X.y,
					r: 4,
					fill: $,
					stroke: "var(--bg-secondary)",
					strokeWidth: 2
				}),
				(() => {
					let e = Y.date, t = G(Y.value), n = re(X.x, X.y, {
						boundsHeight: P,
						boundsWidth: M,
						height: 28,
						offset: 10,
						width: te([e, t], {
							maxWidth: 180,
							minWidth: 90
						})
					}), r = n.x + n.width / 2;
					return /* @__PURE__ */ f(u, { children: [
						/* @__PURE__ */ d("rect", {
							x: n.x,
							y: n.y,
							width: n.width,
							height: n.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: $,
							strokeWidth: 1
						}),
						/* @__PURE__ */ d("text", {
							x: r,
							y: n.y + 10,
							textAnchor: "middle",
							dominantBaseline: "central",
							fill: "var(--text-secondary)",
							fontSize: 9,
							children: e
						}),
						/* @__PURE__ */ d("text", {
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
export { h as AreaChart };
