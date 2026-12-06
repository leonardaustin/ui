import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { estimateTextWidth as n, estimateTooltipWidth as r, formatCompactValue as i, getFittingLabelCount as a, getLabelIndices as o, getSvgTooltipPosition as ee } from "./chartUtils.js";
import { useChartSize as s } from "./useChartSize.js";
import { useId as c, useMemo as l, useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/charts/AreaChart.tsx
var h = {
	top: 16,
	right: 12,
	bottom: 28,
	left: 48
}, te = 600;
function g(e) {
	return e === 0 ? 1 : Math.max(Math.abs(e) * .02, 1);
}
function _({ data: _, height: ne = 240, minValue: v, maxValue: y, startAtZero: b = !1, valueFormatter: x, tooltipValueFormatter: re, xLabelCount: S = 5, "aria-label": C = "Area chart", className: w, onPointerMove: ie, onPointerLeave: ae, ref: T, ...oe }) {
	let E = c(), D = u(null), O = l(() => t(D, T), [T]), [k, A] = d(null), j = s(D), M = j?.width ?? te, N = Math.max(h.top + h.bottom + 1, ne), P = j?.height ?? N, F = (e, t) => j && e && S > 0 ? Math.max(t, n(e) / 2 + 4) : t, I = F(_[0]?.date, h.left), L = F(_.at(-1)?.date, h.right), R = Math.max(1, M - I - L), z = Math.max(1, P - h.top - h.bottom), B = _.length > 0, V = _[0]?.value ?? 0, H = _[0]?.value ?? 0;
	for (let e of _) e.value < V && (V = e.value), e.value > H && (H = e.value);
	let U = v ?? V, W = y ?? H;
	if (b && v === void 0 && V >= 0 && (U = 0), U === W) {
		if (b || v !== void 0 || y !== void 0) {
			let e = g(H);
			v === void 0 && (U = b && V >= 0 ? 0 : V >= 0 ? Math.max(0, V - e) : V - e), y === void 0 && (W = H + e);
		}
		U === W && (W = U + 1);
	}
	let G = W - U, K = x ?? i, q = re ?? x ?? ((e) => e.toLocaleString());
	function J(e) {
		return I + e / Math.max(_.length - 1, 1) * R;
	}
	function Y(e) {
		return h.top + z - (e - U) / G * z;
	}
	let se = _.map((e, t) => `${J(t)},${Y(e.value)}`).join(" "), ce = B ? [
		`${J(0)},${h.top + z}`,
		..._.map((e, t) => `${J(t)},${Y(e.value)}`),
		`${J(_.length - 1)},${h.top + z}`
	].join(" ") : "", X = l(() => _.reduce((e, { date: t }) => Math.max(e, n(t)), 0), [_]), le = j ? Math.min(S, a(_.length, R, X)) : S, ue = o(_.length, le), Z = k === null ? void 0 : _[k], Q = Z && k !== null ? {
		x: J(k),
		y: Y(Z.value)
	} : null;
	function de(e) {
		let t = D.current;
		if (!t || _.length === 0) return;
		let n = t.getScreenCTM(), r;
		if (n) {
			let i = t.createSVGPoint();
			i.x = e.clientX, i.y = e.clientY, r = i.matrixTransform(n.inverse()).x;
		} else {
			let n = t.getBoundingClientRect();
			if (n.width <= 0) return;
			r = (e.clientX - n.left) / n.width * M;
		}
		let i = (r - I) / R, a = Math.round(i * (_.length - 1));
		A(Math.max(0, Math.min(_.length - 1, a)));
	}
	function $() {
		A(null);
	}
	return /* @__PURE__ */ m("svg", {
		...oe,
		ref: O,
		width: "100%",
		height: N,
		viewBox: `0 0 ${M} ${P}`,
		onPointerMove: (e) => {
			ie?.(e), !e.defaultPrevented && de(e);
		},
		onPointerLeave: (e) => {
			ae?.(e), !e.defaultPrevented && $();
		},
		className: e("select-none", w),
		role: "img",
		"aria-label": C,
		children: [
			/* @__PURE__ */ p("defs", { children: /* @__PURE__ */ m("linearGradient", {
				id: E,
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ p("stop", {
					offset: "0%",
					stopColor: "var(--accent)",
					stopOpacity: .3
				}), /* @__PURE__ */ p("stop", {
					offset: "100%",
					stopColor: "var(--accent)",
					stopOpacity: 0
				})]
			}) }),
			/* @__PURE__ */ p("text", {
				x: I - 8,
				y: h.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: K(W)
			}),
			/* @__PURE__ */ p("text", {
				x: I - 8,
				y: h.top + z,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: K(U)
			}),
			/* @__PURE__ */ p("line", {
				x1: I,
				y1: h.top + z,
				x2: I + R,
				y2: h.top + z,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			B && /* @__PURE__ */ p("polygon", {
				points: ce,
				fill: `url(#${E})`
			}),
			B && /* @__PURE__ */ p("polyline", {
				points: se,
				fill: "none",
				stroke: "var(--accent)",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			_.map((e, t) => /* @__PURE__ */ p("circle", {
				cx: J(t),
				cy: Y(e.value),
				r: 8,
				fill: "transparent",
				tabIndex: 0,
				role: "button",
				"aria-label": `${e.date}: ${q(e.value)}`,
				onFocus: () => A(t),
				onBlur: $
			}, `${e.date}-${t}-hit`)),
			ue.map((e) => /* @__PURE__ */ p("text", {
				x: J(e),
				y: P - 4,
				textAnchor: "middle",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: _[e].date
			}, `${_[e].date}-${e}`)),
			Q && Z && /* @__PURE__ */ m(f, { children: [
				/* @__PURE__ */ p("line", {
					x1: Q.x,
					y1: h.top,
					x2: Q.x,
					y2: h.top + z,
					stroke: "var(--border-strong)",
					strokeWidth: 1,
					strokeDasharray: "3 3"
				}),
				/* @__PURE__ */ p("circle", {
					cx: Q.x,
					cy: Q.y,
					r: 4,
					fill: "var(--accent)",
					stroke: "var(--bg-secondary)",
					strokeWidth: 2
				}),
				(() => {
					let e = Z.date, t = q(Z.value), n = ee(Q.x, Q.y, {
						boundsHeight: P,
						boundsWidth: M,
						height: 28,
						offset: 10,
						width: r([e, t], {
							maxWidth: 180,
							minWidth: 90
						})
					}), i = n.x + n.width / 2;
					return /* @__PURE__ */ m(f, { children: [
						/* @__PURE__ */ p("rect", {
							x: n.x,
							y: n.y,
							width: n.width,
							height: n.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: "var(--border)",
							strokeWidth: 1
						}),
						/* @__PURE__ */ p("text", {
							x: i,
							y: n.y + 10,
							textAnchor: "middle",
							dominantBaseline: "central",
							fill: "var(--text-secondary)",
							fontSize: 9,
							children: e
						}),
						/* @__PURE__ */ p("text", {
							x: i,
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
export { _ as AreaChart };
