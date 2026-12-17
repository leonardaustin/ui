import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { MONTHS_LONG as i } from "../../lib/months.js";
import { calendarDateFromParts as a, calendarDateParts as o } from "../../lib/calendar.js";
import { pickerMonth as s } from "../../lib/pickerMonth.js";
import { useRef as c, useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { ChevronLeft as f, ChevronRight as p } from "lucide-react";
//#region src/components/ui/CalendarGrid.tsx
var m = [
	"Mo",
	"Tu",
	"We",
	"Th",
	"Fr",
	"Sa",
	"Su"
];
function h(e, t, n) {
	let r = o(e, n), i = o(t, n);
	return r.year === i.year && r.month === i.month && r.day === i.day;
}
function g(e, t, n) {
	if (!t || !n) return !1;
	let r = e.getTime(), i = Math.min(t.getTime(), n.getTime()), a = Math.max(t.getTime(), n.getTime());
	return r > i && r < a;
}
function _(e, t) {
	return new Date(e, t + 1, 0).getDate();
}
function v(e, t) {
	let n = new Date(e, t, 1).getDay();
	return n === 0 ? 6 : n - 1;
}
function y({ year: y, month: b, timeZone: x, selected: S, rangeStart: C, rangeEnd: w, hoverDate: T, onSelect: E, onMonthChange: D, onHover: O, minDate: k, maxDate: A, className: j, ref: M, ...N }) {
	t("CalendarGrid", j);
	let P = _(y, b), F = v(y, b), I = /* @__PURE__ */ new Date(), L = c(null), [R, z] = l(null);
	function B() {
		return R !== null && R >= 1 && R <= P ? R : S && o(S, x).year === y && o(S, x).month - 1 === b ? o(S, x).day : C && o(C, x).year === y && o(C, x).month - 1 === b ? o(C, x).day : o(I, x).year === y && o(I, x).month - 1 === b ? o(I, x).day : 1;
	}
	let V = y * 12 + b, H = k ? s(k, x) : -Infinity, U = A ? s(A, x) : Infinity, W = k && V === H ? o(k, x).day : 1, G = A && V === U ? o(A, x).day : P, K = n(B(), W, G);
	function q(e, t) {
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
		r >= W && r <= G && (z(r), (L.current?.querySelector(`[data-day="${r}"]`))?.focus());
	}
	function J() {
		b === 0 ? D(y - 1, 11) : D(y, b - 1);
	}
	function Y() {
		b === 11 ? D(y + 1, 0) : D(y, b + 1);
	}
	let X = [];
	for (let e = 0; e < F; e++) X.push(null);
	for (let e = 1; e <= P; e++) X.push(e);
	return /* @__PURE__ */ d("div", {
		...N,
		className: e("w-[252px]", j),
		ref: r(L, M),
		children: [/* @__PURE__ */ d("div", {
			className: "mb-2 flex items-center justify-between",
			children: [
				/* @__PURE__ */ u("button", {
					type: "button",
					onClick: J,
					"data-month-nav": "prev",
					disabled: V <= H,
					"aria-label": "Previous month",
					className: "disabled:opacity-30 text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]",
					children: /* @__PURE__ */ u(f, { className: "h-3.5 w-3.5" })
				}),
				/* @__PURE__ */ d("span", {
					className: "text-text-primary text-xs font-semibold",
					"aria-live": "polite",
					children: [
						i[b],
						" ",
						y
					]
				}),
				/* @__PURE__ */ u("button", {
					type: "button",
					onClick: Y,
					"data-month-nav": "next",
					disabled: V >= U,
					"aria-label": "Next month",
					className: "disabled:opacity-30 text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]",
					children: /* @__PURE__ */ u(p, { className: "h-3.5 w-3.5" })
				})
			]
		}), /* @__PURE__ */ d("div", {
			className: "grid grid-cols-7 gap-0",
			children: [m.map((e) => /* @__PURE__ */ u("div", {
				className: "text-text-tertiary text-2xs flex h-8 items-center justify-center font-medium",
				children: e
			}, e)), X.map((t, n) => {
				if (t === null) return /* @__PURE__ */ u("div", { className: "h-8" }, `empty-${n}`);
				let r = a({
					year: y,
					month: b + 1,
					day: t,
					hour: 0,
					minute: 0,
					second: 0,
					millisecond: 0
				}, x), o = h(r, I, x), s = S ? h(r, S, x) : !1, c = C ? h(r, C, x) : !1, l = w ?? T, d = l ? h(r, l, x) : !1, f = g(r, C ?? null, l ?? null), p = V < H || V > U || t < W || t > G;
				return /* @__PURE__ */ u("button", {
					type: "button",
					"data-day": t,
					disabled: !!p,
					tabIndex: t === K ? 0 : -1,
					"aria-label": `${i[b]} ${t}, ${y}`,
					"aria-current": o ? "date" : void 0,
					onClick: () => E(r),
					onKeyDown: (e) => q(e, t),
					onMouseEnter: () => O?.(r),
					onMouseLeave: () => O?.(null),
					className: e("flex h-8 w-full cursor-pointer items-center justify-center text-xs transition-colors duration-[100ms]", f || c || d ? "ui-range-day" : "rounded-md", p && "cursor-not-allowed opacity-30", !p && !s && !c && !d && !f && "hover:bg-bg-hover text-text-primary", o && !s && !c && !d && "text-accent-fg font-semibold", (s || c || d) && "bg-accent text-text-on-accent font-semibold", f && !s && !c && !d && "bg-accent-muted text-accent-fg"),
					children: t
				}, t);
			})]
		})]
	});
}
//#endregion
export { y as CalendarGrid };
