import { clamp as e } from "../../lib/math.js";
import { estimateTextWidth as t, getFittingLabelCount as n, getLabelIndices as r } from "./chartUtils.js";
import { useId as i, useState as a } from "react";
//#region src/components/charts/barChartUtils.ts
function o(t, n, r, { orientation: o = "horizontal", first: c = 0, move: l } = {}) {
	let u = i(), [d, f] = a(null), [p, m] = a(null), h = d ?? p;
	function g() {
		return n || !t.length ? { role: n ? "group" : "img" } : {
			role: o === "grid" ? "grid" : "listbox",
			tabIndex: r.tabIndex ?? 0,
			"aria-orientation": o === "grid" ? void 0 : o,
			"aria-activedescendant": p !== null && t[p] ? `${u}-${p}` : void 0,
			onFocus(e) {
				r.onFocus?.(e), f(null), m(d ?? c);
			},
			onBlur(e) {
				r.onBlur?.(e), m(null);
			},
			onKeyDown(n) {
				if (r.onKeyDown?.(n), n.defaultPrevented || n.altKey || n.ctrlKey || n.metaKey || n.shiftKey) return;
				let i = n.key === "ArrowLeft" || n.key === "ArrowRight", a = n.key === "ArrowUp" || n.key === "ArrowDown";
				if (!i && !a) return;
				let s = i ? "horizontal" : "vertical";
				if (o !== "grid" && o !== s) return;
				n.preventDefault(), f(null);
				let u = n.key === "ArrowRight" || n.key === "ArrowDown" ? 1 : -1, d = p !== null && p < t.length ? p : c;
				m(l ? l(d, u, s) : e(d + u, 0, t.length - 1));
			}
		};
	}
	function _(e) {
		return n ? s(n, t[e], e) : {
			id: `${u}-${e}`,
			role: o === "grid" ? "gridcell" : "option",
			"aria-selected": e === p
		};
	}
	return {
		hoverIndex: h,
		setHoverIndex: f,
		chartProps: g(),
		barProps: _
	};
}
function s(e, t, n) {
	return {
		tabIndex: 0,
		role: "button",
		onClick: () => e(t, n),
		onKeyDown(r) {
			r.key !== "Enter" && r.key !== " " || (r.preventDefault(), r.repeat || e(t, n));
		}
	};
}
function c(e, i, a, o) {
	let s = a ?? 600, c = (e, n) => a && i > 0 && e ? Math.max(n, Math.min(s / 4, t(e) / 2 + 4)) : n, l = c(e[0], o.left), u = Math.max(0, s - l - c(e.at(-1), o.right)), d = i;
	if (a && e.length > 1 && i > 1) {
		let r = e.reduce((e, n) => Math.max(e, t(n)), 0), a = u * (1 - 1 / e.length);
		d = Math.min(i, n(e.length, a, r));
	}
	return {
		left: l,
		plotWidth: u,
		indices: new Set(r(e.length, d))
	};
}
//#endregion
export { c as getBarAxisLayout, o as useBarNavigation };
