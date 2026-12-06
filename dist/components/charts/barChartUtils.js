import { clamp as e } from "../../lib/math.js";
import { estimateTextWidth as t, getFittingLabelCount as n, getLabelIndices as r } from "./chartUtils.js";
import { useId as i, useState as a } from "react";
//#region src/components/charts/barChartUtils.ts
function o(t, n, r) {
	let o = i(), [c, l] = a(null), [u, d] = a(null), f = c ?? u;
	function p() {
		return n || !t.length ? { role: n ? "group" : "img" } : {
			role: "listbox",
			tabIndex: r.tabIndex ?? 0,
			"aria-orientation": "horizontal",
			"aria-activedescendant": u !== null && t[u] ? `${o}-${u}` : void 0,
			onFocus(e) {
				r.onFocus?.(e), l(null), d(c ?? 0);
			},
			onBlur(e) {
				r.onBlur?.(e), d(null);
			},
			onKeyDown(n) {
				if (r.onKeyDown?.(n), n.defaultPrevented || n.altKey || n.ctrlKey || n.metaKey || n.shiftKey || n.key !== "ArrowLeft" && n.key !== "ArrowRight") return;
				n.preventDefault(), l(null);
				let i = n.key === "ArrowRight" ? 1 : -1;
				d(e((u ?? 0) + i, 0, t.length - 1));
			}
		};
	}
	function m(e) {
		return n ? s(n, t[e], e) : {
			id: `${o}-${e}`,
			role: "option",
			"aria-selected": e === u
		};
	}
	return {
		hoverIndex: f,
		setHoverIndex: l,
		chartProps: p(),
		barProps: m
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
