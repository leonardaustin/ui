import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { mergeRefs as i } from "../../lib/mergeRefs.js";
import { usePopover as a } from "../../hooks/usePopover.js";
import { useControlName as o } from "./useNamedControl.js";
import { useControllableState as s } from "../../hooks/useControllableState.js";
import { formatPickerDate as c } from "../../lib/calendar.js";
import { pickerMonth as l } from "../../lib/pickerMonth.js";
import { CalendarGrid as ee } from "./CalendarGrid.js";
import { useLayoutEffect as u, useMemo as te, useRef as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { Calendar as h } from "lucide-react";
//#region src/components/ui/DateRangePicker.tsx
var ne = {
	start: null,
	end: null
};
function g({ minDate: g, maxDate: _, label: v, "aria-label": y, "aria-labelledby": b, value: re, defaultValue: x = ne, onValueChange: S, placeholder: ie = "Select date range...", format: C = c, ref: w, className: T, ...ae }) {
	t("DateRangePicker", T);
	let oe = r(), [E, se] = s({
		value: re,
		defaultValue: x,
		onChange: S
	}), { open: D, show: ce, close: O, rootRef: k, anchorRef: A, triggerRef: j, popupRef: M, labelId: N, popupId: le, triggerAria: P } = a({
		haspopup: "dialog",
		labelled: !!v
	}), F = o("DateRangePicker", v, y, b) || y && N, ue = te(() => i(w, k), [w, k]), I = d(null), L = d(null), [R, z] = f(!0), [B, V] = f(() => l(E.start ?? /* @__PURE__ */ new Date())), H = g ? l(g) : -Infinity, U = _ ? l(_) : Infinity, W = !R && H < U, G = n(B, H, U - +!!W), K = G + 1;
	u(() => {
		let e = M.current, t = I.current, n = t?.parentElement, r = e?.ownerDocument.defaultView;
		if (!D || !e || !t || !n || !r) return;
		let i = e.ownerDocument, a = () => {
			let a = parseFloat(r.getComputedStyle(n).columnGap), o = e.offsetWidth - n.offsetWidth, s = 2 * t.offsetWidth + a + o + 16 > i.documentElement.clientWidth, c = i.activeElement;
			if (s !== R && e.contains(c)) {
				c?.getAttribute("data-month-nav") === "next" && (L.current = ":scope > :last-child [data-month-nav=\"next\"]");
				let e = c?.getAttribute("data-day");
				s && e && !t.contains(c) && (L.current = `[data-day="${e}"]`, V(K));
			}
			z(s);
		}, o = typeof ResizeObserver > "u" ? null : new ResizeObserver(a);
		o?.observe(e);
		let s = o ? 0 : r.requestAnimationFrame(a);
		return r.addEventListener("resize", a), () => {
			o?.disconnect(), r.cancelAnimationFrame(s), r.removeEventListener("resize", a);
		};
	}, [
		D,
		M,
		K,
		R
	]), u(() => {
		let e = L.current;
		e && (L.current = null, I.current?.parentElement?.querySelector(e)?.focus({ preventScroll: !0 }));
	}, [R]);
	let [de, fe] = f(null), [q, J] = f("start"), [Y, X] = f(E.start), [pe, Z] = f(E.end);
	function me() {
		if (D) {
			O("toggle");
			return;
		}
		X(E.start), Z(E.end), J("start"), z(!0), E.start && V(l(E.start)), ce();
	}
	function he(e) {
		q === "start" ? (X(e), Z(null), J("end")) : (Y && e < Y ? (Z(Y), X(e)) : Z(e), J("start"), se({
			start: Y && e < Y ? e : Y,
			end: Y && e < Y ? Y : e
		}), O("select"));
	}
	let { start: Q, end: $ } = E;
	return /* @__PURE__ */ m("div", {
		...ae,
		ref: ue,
		className: e("flex flex-col gap-1.5", T),
		children: [
			v && /* @__PURE__ */ p("span", {
				id: N,
				className: "ui-field-label text-xs font-medium",
				children: v
			}),
			!v && y && /* @__PURE__ */ p("span", {
				hidden: !0,
				id: N,
				children: y
			}),
			/* @__PURE__ */ m("div", {
				className: "relative",
				ref: A,
				children: [
					/* @__PURE__ */ p("button", {
						type: "button",
						ref: j,
						...P,
						"aria-labelledby": F ? `${F} ${P.id}` : P["aria-labelledby"],
						onClick: me,
						"data-control-size": oe,
						className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms]", "px-2 pr-7"),
						children: Q ? $ ? `${C(Q)} – ${C($)}` : C(Q) : /* @__PURE__ */ p("span", {
							className: "text-text-placeholder",
							children: ie
						})
					}),
					/* @__PURE__ */ p(h, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
					D && /* @__PURE__ */ m("div", {
						ref: M,
						id: le,
						role: "dialog",
						"aria-label": "Choose date range",
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
						children: [/* @__PURE__ */ p("div", {
							className: "mb-2 flex items-center justify-center",
							children: /* @__PURE__ */ p("span", {
								className: "text-text-tertiary text-2xs flex-1 text-center",
								"aria-live": "polite",
								children: q === "start" ? "Select start date" : "Select end date"
							})
						}), /* @__PURE__ */ p("div", {
							className: "ui-range-months flex w-max gap-4",
							children: (W ? [G, K] : [G]).map((e, t) => /* @__PURE__ */ p(ee, {
								ref: t === 0 ? I : void 0,
								year: Math.floor(e / 12),
								month: e - Math.floor(e / 12) * 12,
								minDate: g,
								maxDate: _,
								rangeStart: Y,
								rangeEnd: pe,
								hoverDate: q === "end" ? de : null,
								onSelect: he,
								onMonthChange: (e, n) => V(e * 12 + n - t),
								onHover: fe
							}, t))
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { g as DateRangePicker };
