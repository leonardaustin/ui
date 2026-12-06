import { estimateTextWidth as e, getFittingLabelCount as t, getLabelIndices as n } from "./chartUtils.js";
//#region src/components/charts/barChartUtils.ts
function r(e, t, n) {
	return e ? {
		onClick: () => e(t, n),
		onKeyDown(r) {
			r.key !== "Enter" && r.key !== " " || (r.preventDefault(), r.repeat || e(t, n));
		}
	} : {};
}
function i(r, i, a, o) {
	let s = a ?? 600, c = (t, n) => a && i > 0 && t ? Math.max(n, Math.min(s / 4, e(t) / 2 + 4)) : n, l = c(r[0], o.left), u = Math.max(0, s - l - c(r.at(-1), o.right)), d = i;
	if (a && r.length > 1 && i > 1) {
		let n = r.reduce((t, n) => Math.max(t, e(n)), 0), a = u * (1 - 1 / r.length);
		d = Math.min(i, t(r.length, a, n));
	}
	return {
		left: l,
		plotWidth: u,
		indices: new Set(n(r.length, d))
	};
}
//#endregion
export { r as getBarActivationProps, i as getBarAxisLayout };
