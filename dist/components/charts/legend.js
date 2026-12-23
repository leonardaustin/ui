import { createContext as e, useContext as t, useRef as n, useState as r } from "react";
//#region src/components/charts/legend.ts
function i(e, t, i = !1) {
	let [a, o] = r(/* @__PURE__ */ new Set()), [s, c] = r(null), [l, u] = r(null), d = n(null), f = e.filter((e) => !a.has(e.key)), p = f.find((e) => e.key === (s ?? l))?.key;
	function m() {
		o(/* @__PURE__ */ new Set()), c(null), d.current = null;
	}
	function h(n, r) {
		if (t === "highlight") {
			u(l === n ? null : n), c(null);
			return;
		}
		let i = f.length === 1 && f[0].key === n, s = d.current, p = "pointerType" in r.nativeEvent && r.nativeEvent.pointerType === "touch", h = s?.key === n && (r.detail === 2 || p && r.timeStamp - s.time < 350);
		if (t === "isolate" && (r.shiftKey || h)) (h ? s.alone : i) ? m() : o(new Set(e.map((e) => e.key).filter((e) => e !== n))), d.current = null;
		else {
			d.current = r.detail > 0 ? {
				key: n,
				alone: i,
				time: r.timeStamp
			} : null;
			let e = new Set(a);
			e.has(n) ? e.delete(n) : i ? e.clear() : e.add(n), o(e);
		}
		c(null);
	}
	return {
		items: e,
		byKey: new Map(e.map((e) => [e.key, e])),
		mode: t,
		hidden: a,
		preserveDomain: i,
		active: p,
		pinned: l,
		setHighlight: c,
		activate: h,
		showAll: m,
		filtered: f.length !== e.length,
		dimmed: (e) => p !== void 0 && p !== e,
		markProps: (e) => ({
			onPointerEnter: () => c(e),
			onPointerLeave: () => c(null)
		})
	};
}
var a = e(null);
function o() {
	return t(a);
}
//#endregion
export { a as LegendContext, o as useChartLegend, i as useLegendState };
