import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { toneClasses as r } from "../../lib/tones.js";
import { chartTone as i } from "../../lib/seriesColors.js";
import { chartState as a } from "./ChartState.js";
import { clamp as o } from "../../lib/math.js";
import { checkChartName as s } from "./chartUtils.js";
import { Text as c } from "../ui/Text.js";
import { InternalInline as l } from "../ui/Inline.js";
import { InternalStack as u } from "../ui/Stack.js";
import { useRef as d, useState as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
import { ChevronDown as g, ChevronRight as _ } from "lucide-react";
//#region src/components/charts/WaterfallChart.tsx
function v(e, t = e.tone) {
	return r(i(t ?? (e.error ? "red" : "accent")));
}
function y(e, t) {
	return e.statusLabel ?? (e.error ? "Error · " : "") + t(e.duration);
}
function b(r) {
	let { axis: i, loading: o, emptyMessage: d, items: f, duration: p, formatDuration: g, selectedId: _, onSelect: b, label: x, className: S, "aria-label": C, ...w } = r;
	if (n("WaterfallChart", S), s("WaterfallChart", C), o || !f.length) return a({
		loading: o,
		emptyMessage: d
	}, C);
	let E = {
		...w,
		role: "group",
		"aria-label": C
	};
	if (i) {
		let n = (i.end ?? p) - (i.start ?? 0), a = n > 0 && i.tick > 0 && Number.isFinite(n / i.tick);
		return t(a, "WaterfallChart:axis", "[ui/WaterfallChart] Supply a positive axis.tick and an end greater than start."), a ? /* @__PURE__ */ m("div", {
			...E,
			className: e("ui-waterfall min-w-0 overflow-x-auto", S),
			children: /* @__PURE__ */ m(T, {
				...r,
				axis: i
			})
		}) : null;
	}
	let D = p > 0 ? 100 / p : 0;
	return /* @__PURE__ */ h("div", {
		...E,
		className: e("ui-waterfall", S),
		children: [/* @__PURE__ */ h("div", {
			className: "ui-waterfall-row",
			children: [
				/* @__PURE__ */ m(c, {
					tone: "secondary",
					children: x
				}),
				/* @__PURE__ */ m(c, {
					tone: "muted",
					children: g(0)
				}),
				/* @__PURE__ */ m(c, {
					tone: "muted",
					children: g(p)
				})
			]
		}), f.map((t) => {
			let n = t.id === _, r = v(t), i = t.selectable === !1 ? "div" : "button";
			return /* @__PURE__ */ h(i, {
				type: i === "button" ? "button" : void 0,
				className: "ui-waterfall-row",
				"aria-pressed": i === "button" ? n : void 0,
				onClick: i === "button" ? () => b(n ? void 0 : t.id) : void 0,
				children: [
					/* @__PURE__ */ h(u, {
						as: "span",
						gap: 0,
						className: "min-w-0",
						children: [/* @__PURE__ */ h(l, {
							as: "span",
							gap: 1.5,
							align: "center",
							className: r.text,
							title: t.label,
							children: [t.icon, /* @__PURE__ */ m(c, {
								wrap: "truncate",
								children: t.label
							})]
						}), t.description && /* @__PURE__ */ m(c, {
							tone: "muted",
							size: "2xs",
							wrap: "truncate",
							children: t.description
						})]
					}),
					/* @__PURE__ */ m("span", {
						className: "ui-waterfall-track",
						"data-bar-style": t.barStyle,
						children: t.barStyle !== "none" && /* @__PURE__ */ m("span", {
							className: e(r.dot, t.barStyle === "active" && "animate-pulse-subtle"),
							"data-striped": t.barStyle === "striped" || void 0,
							style: {
								marginInlineStart: t.offset * D + "%",
								width: t.duration * D + "%"
							}
						})
					}),
					/* @__PURE__ */ m(c, {
						tone: t.error ? "danger" : "secondary",
						children: y(t, g)
					})
				]
			}, t.id);
		})]
	});
}
var x = (e) => Number(e.toPrecision(12));
function S(e, t) {
	let n = Math.trunc(e);
	return n + x(e - n + t);
}
function C(e, t, n) {
	let r = Math.max(1, x((t - e) / n / 12)), i = 10 ** Math.floor(Math.log10(r)), a = x(n * [
		1,
		2,
		5,
		10
	].find((e) => e * i >= r) * i), s = Math.ceil(e / a) * a - e, c = [e];
	for (let n = 0; n < 12; n++) {
		let r = o(S(e, s + n * a), e, t);
		if (r >= t - a / 2) break;
		r > e + a / 2 && c.push(r);
	}
	return [...c, t];
}
function w(e) {
	return {
		label: "",
		offset: e.offset,
		segments: [{
			label: "",
			duration: e.duration,
			fill: e.barStyle === "striped" ? "striped" : "solid"
		}]
	};
}
function T({ axis: t, items: n, duration: r, formatDuration: i, selectedId: a, onSelect: s, label: l }) {
	let { start: u = 0, end: b = r, tick: T, formatTick: E = i, cursor: D, groups: O } = t, k = d(null), [A, j] = f(), [M, N] = f(!1), P = b - u, F = 2 ** -52 * Math.max(P, Math.abs(u), Math.abs(b)), I = C(u, b, T), L = (e) => (e - u) * 100 / P + "%", R = D?.step ?? T, z = Math.floor(x(P / R));
	function B(e) {
		return o(S(u, o(Math.round(x((e - u) / R)), 0, z) * R), u, b);
	}
	let V = B(D?.value ?? u), H = D?.value === void 0 ? A ?? (M ? V : void 0) : V, U = D && H !== void 0 && H >= u && H <= b, W = D?.format ?? E;
	function G(t, n, r, o) {
		let { offset: s } = n, c = n.segments.filter((e) => e.duration >= 0), l = c.reduce((e, t) => e + t.duration, 0), d = Math.max(u, s), f = Math.min(b, s + l);
		if (f < d || l > 0 && f - d <= F) return null;
		let p = n.label || c.some((e) => e.label), h = n.onSelect ?? (p ? o : void 0), g = p && !h, _ = h ? "button" : "span", y = [
			t.label,
			n.label,
			...c.map((e) => e.label + " " + i(e.duration))
		].filter(Boolean).join(" · "), x = s;
		return /* @__PURE__ */ m(_, {
			className: e("ui-waterfall-interval", l === 0 && v(t, c[0]?.tone).dot, t.barStyle === "active" && "animate-pulse-subtle"),
			style: {
				left: L(d),
				width: (f - d) * 100 / P + "%"
			},
			title: y,
			type: h ? "button" : void 0,
			role: g ? "img" : void 0,
			tabIndex: g ? 0 : void 0,
			"aria-label": h || p ? y : void 0,
			"aria-pressed": n.onSelect ? n.selected : h ? a === t.id : void 0,
			onClick: h,
			children: c.map((e, n) => {
				let r = Math.max(d, x);
				x += e.duration;
				let i = Math.min(f, x) - r;
				return i <= F ? null : /* @__PURE__ */ m("span", {
					"data-fill": e.fill,
					className: v(t, e.tone).dot,
					style: { flexGrow: i / (f - d) }
				}, n);
			})
		}, r);
	}
	function K(e, t = !1) {
		let n = a === e.id, r = e.selectable === !1 ? void 0 : () => s(n ? void 0 : e.id), o = r ? "button" : "div", l = y(e, i);
		return /* @__PURE__ */ h("div", {
			className: "ui-waterfall-line",
			"data-selected": n || void 0,
			"data-lane": t || void 0,
			children: [/* @__PURE__ */ h(o, {
				className: "ui-waterfall-name",
				type: r ? "button" : void 0,
				title: [
					e.label,
					e.description,
					l
				].filter(Boolean).join(" · "),
				"aria-pressed": r ? n : void 0,
				onClick: r,
				children: [
					e.icon && /* @__PURE__ */ m("span", {
						className: v(e).text,
						children: e.icon
					}),
					/* @__PURE__ */ m(c, {
						wrap: "truncate",
						children: e.label
					}),
					/* @__PURE__ */ m(c, {
						size: "2xs",
						tone: e.error ? "danger" : "secondary",
						children: l
					})
				]
			}), /* @__PURE__ */ m("div", {
				className: "ui-waterfall-bars",
				children: e.barStyle !== "none" && (e.intervals ?? [w(e)]).map((t, n) => G(e, t, n, r))
			})]
		}, e.id);
	}
	return /* @__PURE__ */ h("div", {
		className: "ui-waterfall-time",
		"data-compact": t.compact || void 0,
		onPointerMove: (e) => {
			if (!D || e.pointerType !== "mouse" || !k.current) return;
			let t = k.current.getBoundingClientRect(), n = (e.clientX - t.left) / t.width;
			j(n < 0 || n > 1 ? void 0 : B(u + n * P));
		},
		onPointerLeave: () => j(void 0),
		children: [
			/* @__PURE__ */ h("div", {
				className: "ui-waterfall-line",
				children: [/* @__PURE__ */ m("span", {
					className: "ui-waterfall-readout",
					"data-active": U || void 0,
					children: U ? W(H) : l
				}), /* @__PURE__ */ h("div", {
					className: "ui-waterfall-ruler",
					ref: k,
					children: [I.map((e) => /* @__PURE__ */ m("span", {
						style: { left: L(e) },
						children: E(e)
					}, e)), D && /* @__PURE__ */ m("input", {
						type: "range",
						"aria-label": D.label,
						min: u,
						max: b,
						step: R,
						value: V,
						"aria-valuetext": W(V),
						onFocus: () => N(!0),
						onBlur: () => N(!1),
						onKeyDown: (e) => {
							j(void 0), e.key === "Escape" && U && (e.preventDefault(), N(!1), D.onChange(void 0));
						},
						onChange: (e) => {
							j(void 0), D.onChange(e.currentTarget.valueAsNumber);
						}
					})]
				})]
			}),
			/* @__PURE__ */ h("div", {
				className: "ui-waterfall-guide",
				"aria-hidden": "true",
				children: [I.map((e) => /* @__PURE__ */ m("span", { style: { left: L(e) } }, e)), U && /* @__PURE__ */ m("span", {
					className: "ui-waterfall-cursor",
					style: { left: L(H) }
				})]
			}),
			n.map((e, t) => {
				let r = e.group && O?.[e.group], i = r && r.expanded ? g : _;
				return /* @__PURE__ */ h("div", { children: [r && e.group !== n[t - 1]?.group && /* @__PURE__ */ h("button", {
					className: "ui-waterfall-group",
					type: "button",
					"aria-expanded": r.expanded,
					onClick: r.onToggle,
					children: [/* @__PURE__ */ m(i, { size: 14 }), r.label]
				}), (!r || r.expanded) && /* @__PURE__ */ h(p, { children: [K(e), e.lanes?.map((e) => K(e, !0))] })] }, e.id);
			})
		]
	});
}
//#endregion
export { b as WaterfallChart };
