import { devCheck as e } from "../../lib/dev.js";
import { clamp as t } from "../../lib/math.js";
//#region src/components/charts/chartUtils.ts
function n(e) {
	let t = Math.abs(e);
	return t >= 1e6 ? `${(e / 1e6).toFixed(1)}M` : t >= 1e3 ? `${(e / 1e3).toFixed(1)}k` : String(e);
}
function r(e, t) {
	if (e <= 0 || t <= 0) return [];
	if (e === 1 || t === 1) return [0];
	let n = Math.min(e, Math.max(2, Math.floor(t))), r = (e - 1) / (n - 1), i = /* @__PURE__ */ new Set();
	for (let e = 0; e < n; e += 1) i.add(Math.round(e * r));
	return i.add(e - 1), Array.from(i).sort((e, t) => e - t);
}
function i(e, t, n) {
	if (e < 2) return e;
	let r = t / (e - 1), i = Math.max(1, Math.ceil((n + 12) / r));
	return 1 + Math.floor((e - 1) / i);
}
function a(e) {
	return Number.isFinite(e) ? Math.max(0, e) : 0;
}
function o(e, t) {
	let n = String(e ?? "");
	return t === void 0 || t <= 0 || n.length <= t ? n : t <= 3 ? n.slice(0, t) : `${n.slice(0, t - 3)}...`;
}
function s(e, t = 10) {
	let n = 0;
	for (let r of e) r === " " ? n += t * .32 : /[A-Z0-9]/.test(r) ? n += t * .62 : /[il.,:;|'`]/.test(r) ? n += t * .28 : /[MW@#%&]/.test(r) ? n += t * .82 : n += t * .54;
	return Math.ceil(n);
}
function c(e, { maxWidth: n = 220, minWidth: r = 72, paddingX: i = 20 } = {}) {
	return t(e.reduce((e, t) => Math.max(e, s(t, 11)), 0) + i, r, n);
}
function l(e, n, { boundsHeight: r, boundsWidth: i, height: a, margin: o = 0, offset: s = 8, width: c }) {
	let l = Math.max(1, Math.min(c, i - o * 2)), u = Math.max(1, Math.min(a, r - o * 2)), d = Math.max(o, i - l - o), f = Math.max(o, r - u - o), p = t(e - l / 2, o, d), m = n - u - s, h = m >= o ? "above" : "below";
	return {
		height: u,
		placement: h,
		width: l,
		x: p,
		y: h === "above" ? m : t(n + s, o, f)
	};
}
function u({ anchorX: e, anchorY: t, boundsHeight: n, boundsWidth: r, height: i, margin: a = 0, offset: o = 8, width: s }) {
	let c = l(e, t, {
		boundsHeight: n,
		boundsWidth: r,
		height: i,
		margin: a,
		offset: o,
		width: s
	});
	return {
		left: c.x + c.width / 2,
		minWidth: c.width,
		top: c.y + c.height / 2,
		transform: "translate(-50%, -50%)",
		width: c.width
	};
}
function d(t, n, r = !1) {
	e(r || !!n?.trim(), t + ":name", "[ui/" + t + "] Supply an accessible chart name (G1). See RULEBOOK.md#g1.");
}
function f(t, n) {
	e(!!n, t + ":tone", "[ui/" + t + "] Supply a tone for the measure (G2). See RULEBOOK.md#g2.");
}
function p(t, n, r) {
	for (let [i, a] of Object.entries({
		xLabel: n,
		yLabel: r
	})) e(!!a?.trim(), t + ":" + i, "[ui/" + t + "] Supply " + i + " (G4). See RULEBOOK.md#g4.");
}
//#endregion
export { p as checkAxes, d as checkChartName, f as checkChartTone, s as estimateTextWidth, c as estimateTooltipWidth, n as formatCompactValue, i as getFittingLabelCount, u as getFloatingTooltipStyle, r as getLabelIndices, a as getPositiveValue, l as getSvgTooltipPosition, o as truncateChartLabel };
