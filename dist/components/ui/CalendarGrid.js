import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { clamp as n } from "../../lib/math.js";
import { MONTHS_LONG as r } from "../../lib/months.js";
import { calendarDateFromParts as i, calendarDateParts as a } from "../../lib/calendar.js";
import { pickerMonth as o } from "../../lib/pickerMonth.js";
import { useRef as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { ChevronLeft as d, ChevronRight as f } from "lucide-react";
//#region src/components/ui/CalendarGrid.tsx
var p = [
	"Mo",
	"Tu",
	"We",
	"Th",
	"Fr",
	"Sa",
	"Su"
];
function m(e, t, n) {
	let r = a(e, n), i = a(t, n);
	return r.year === i.year && r.month === i.month && r.day === i.day;
}
function h(e, t, n) {
	if (!t || !n) return !1;
	let r = e.getTime(), i = Math.min(t.getTime(), n.getTime()), a = Math.max(t.getTime(), n.getTime());
	return r > i && r < a;
}
function g(e, t) {
	return new Date(e, t + 1, 0).getDate();
}
function _(e, t) {
	let n = new Date(e, t, 1).getDay();
	return n === 0 ? 6 : n - 1;
}
function v({ year: v, month: y, timeZone: b, selected: x, rangeStart: S, rangeEnd: C, hoverDate: w, onSelect: T, onMonthChange: E, onHover: D, minDate: O, maxDate: k, className: A, ref: j, ...M }) {
	let N = g(v, y), P = _(v, y), F = /* @__PURE__ */ new Date(), I = s(null), [L, R] = c(null);
	function z() {
		return L !== null && L >= 1 && L <= N ? L : x && a(x, b).year === v && a(x, b).month - 1 === y ? a(x, b).day : S && a(S, b).year === v && a(S, b).month - 1 === y ? a(S, b).day : a(F, b).year === v && a(F, b).month - 1 === y ? a(F, b).day : 1;
	}
	let B = v * 12 + y, V = O ? o(O, b) : -Infinity, H = k ? o(k, b) : Infinity, U = O && B === V ? a(O, b).day : 1, W = k && B === H ? a(k, b).day : N, G = n(z(), U, W);
	function K(e, t) {
		let n = 0;
		switch (e.key) {
			case "ArrowRight":
				n = 1;
				break;
			case "ArrowLeft":
				n = -1;
				break;
			case "ArrowDown":
				n = 7;
				break;
			case "ArrowUp":
				n = -7;
				break;
			default: return;
		}
		e.preventDefault();
		let r = t + n;
		r >= U && r <= W && (R(r), (I.current?.querySelector(`[data-day="${r}"]`))?.focus());
	}
	function q() {
		y === 0 ? E(v - 1, 11) : E(v, y - 1);
	}
	function J() {
		y === 11 ? E(v + 1, 0) : E(v, y + 1);
	}
	let Y = [];
	for (let e = 0; e < P; e++) Y.push(null);
	for (let e = 1; e <= N; e++) Y.push(e);
	return /* @__PURE__ */ u("div", {
		...M,
		className: e("w-[252px]", A),
		ref: t(I, j),
		children: [/* @__PURE__ */ u("div", {
			className: "mb-2 flex items-center justify-between",
			children: [
				/* @__PURE__ */ l("button", {
					type: "button",
					onClick: q,
					"data-month-nav": "prev",
					disabled: B <= V,
					"aria-label": "Previous month",
					className: "disabled:opacity-30 text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]",
					children: /* @__PURE__ */ l(d, { className: "h-3.5 w-3.5" })
				}),
				/* @__PURE__ */ u("span", {
					className: "text-text-primary text-xs font-semibold",
					"aria-live": "polite",
					children: [
						r[y],
						" ",
						v
					]
				}),
				/* @__PURE__ */ l("button", {
					type: "button",
					onClick: J,
					"data-month-nav": "next",
					disabled: B >= H,
					"aria-label": "Next month",
					className: "disabled:opacity-30 text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]",
					children: /* @__PURE__ */ l(f, { className: "h-3.5 w-3.5" })
				})
			]
		}), /* @__PURE__ */ u("div", {
			className: "grid grid-cols-7 gap-0",
			children: [p.map((e) => /* @__PURE__ */ l("div", {
				className: "text-text-tertiary text-2xs flex h-8 items-center justify-center font-medium",
				children: e
			}, e)), Y.map((t, n) => {
				if (t === null) return /* @__PURE__ */ l("div", { className: "h-8" }, `empty-${n}`);
				let a = i({
					year: v,
					month: y + 1,
					day: t,
					hour: 0,
					minute: 0,
					second: 0,
					millisecond: 0
				}, b), o = m(a, F, b), s = x ? m(a, x, b) : !1, c = S ? m(a, S, b) : !1, u = C ?? w, d = u ? m(a, u, b) : !1, f = h(a, S ?? null, u ?? null), p = B < V || B > H || t < U || t > W;
				return /* @__PURE__ */ l("button", {
					type: "button",
					"data-day": t,
					disabled: !!p,
					tabIndex: t === G ? 0 : -1,
					"aria-label": `${r[y]} ${t}, ${v}`,
					"aria-current": o ? "date" : void 0,
					onClick: () => T(a),
					onKeyDown: (e) => K(e, t),
					onMouseEnter: () => D?.(a),
					onMouseLeave: () => D?.(null),
					className: e("flex h-8 w-full cursor-pointer items-center justify-center text-xs transition-colors duration-[100ms]", f || c || d ? "ui-range-day" : "rounded-md", p && "cursor-not-allowed opacity-30", !p && !s && !c && !d && !f && "hover:bg-bg-hover text-text-primary", o && !s && !c && !d && "text-accent-fg font-semibold", (s || c || d) && "bg-accent text-text-on-accent font-semibold", f && !s && !c && !d && "bg-accent-muted text-accent-fg"),
					children: t
				}, t);
			})]
		})]
	});
}
//#endregion
export { v as CalendarGrid };
