import { devCheck as e } from "./dev.js";
import { isTone as t } from "./tones.js";
//#region src/lib/seriesColors.ts
var n = {
	"series-1": "blue",
	"series-2": "green",
	"series-3": "purple",
	"series-4": "yellow",
	"series-5": "red",
	"series-6": "teal",
	"series-7": "orange",
	"series-8": "rose"
}, r = Object.values(n);
function i(e) {
	return typeof e == "string" && Object.hasOwn(n, e);
}
function a(r) {
	return t(r) ? r : i(r) ? n[r] : (e(!1, "Chart:tone", "[ui/Chart] Use a series colour or a named tone (G2). See RULEBOOK.md#g2."), "accent");
}
function o({ tone: e }, t) {
	let n = e === void 0 ? t === void 0 ? "accent" : r[t % r.length] : a(e);
	return n === "gray" || n === "neutral" ? "var(--text-tertiary)" : `var(--${n})`;
}
function s(e, t) {
	return {
		...e,
		color: o(e, t)
	};
}
//#endregion
export { a as chartTone, i as isSeriesColor, o as resolveChartColor, s as withSeriesColor };
