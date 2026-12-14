import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { clamp as n } from "../../lib/math.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { useControllableState as i } from "../../hooks/useControllableState.js";
import { usePopover as a } from "../../hooks/usePopover.js";
import { formatPickerDate as o } from "../../lib/calendar.js";
import { pickerMonth as s } from "../../lib/pickerMonth.js";
import { CalendarGrid as c } from "./CalendarGrid.js";
import { useLayoutEffect as l, useMemo as u, useRef as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { Calendar as h } from "lucide-react";
//#region src/components/ui/DateRangePicker.tsx
var g = {
	start: null,
	end: null
};
function _({ minDate: _, maxDate: v, controlSize: y, label: b, value: ee, defaultValue: te = g, onValueChange: ne, placeholder: x = "Select date range...", format: S = o, ref: C, className: w, ...T }) {
	let E = r(y), [D, O] = i({
		value: ee,
		defaultValue: te,
		onChange: ne
	}), { open: k, show: A, close: j, rootRef: M, anchorRef: re, triggerRef: ie, popupRef: N, labelId: ae, popupId: oe, triggerAria: se } = a({
		haspopup: "dialog",
		labelled: !!b
	}), P = u(() => t(C, M), [C, M]), F = d(null), I = d(null), [L, R] = f(!0), [z, B] = f(() => s(D.start ?? /* @__PURE__ */ new Date())), V = _ ? s(_) : -Infinity, H = v ? s(v) : Infinity, U = !L && V < H, W = n(z, V, H - +!!U), G = W + 1;
	l(() => {
		let e = N.current, t = F.current, n = t?.parentElement, r = e?.ownerDocument.defaultView;
		if (!k || !e || !t || !n || !r) return;
		let i = e.ownerDocument, a = () => {
			let a = parseFloat(r.getComputedStyle(n).columnGap), o = e.offsetWidth - n.offsetWidth, s = 2 * t.offsetWidth + a + o + 16 > i.documentElement.clientWidth, c = i.activeElement;
			if (s !== L && e.contains(c)) {
				c?.getAttribute("data-month-nav") === "next" && (I.current = ":scope > :last-child [data-month-nav=\"next\"]");
				let e = c?.getAttribute("data-day");
				s && e && !t.contains(c) && (I.current = `[data-day="${e}"]`, B(G));
			}
			R(s);
		}, o = typeof ResizeObserver > "u" ? null : new ResizeObserver(a);
		o?.observe(e);
		let s = o ? 0 : r.requestAnimationFrame(a);
		return r.addEventListener("resize", a), () => {
			o?.disconnect(), r.cancelAnimationFrame(s), r.removeEventListener("resize", a);
		};
	}, [
		k,
		N,
		G,
		L
	]), l(() => {
		let e = I.current;
		e && (I.current = null, F.current?.parentElement?.querySelector(e)?.focus({ preventScroll: !0 }));
	}, [L]);
	let [ce, le] = f(null), [K, q] = f("start"), [J, Y] = f(D.start), [ue, X] = f(D.end);
	function de() {
		if (k) {
			j("toggle");
			return;
		}
		Y(D.start), X(D.end), q("start"), R(!0), D.start && B(s(D.start)), A();
	}
	function Z(e) {
		K === "start" ? (Y(e), X(null), q("end")) : (J && e < J ? (X(J), Y(e)) : X(e), q("start"), O({
			start: J && e < J ? e : J,
			end: J && e < J ? J : e
		}), j("select"));
	}
	let { start: Q, end: $ } = D;
	return /* @__PURE__ */ m("div", {
		...T,
		ref: P,
		className: e("flex flex-col gap-1.5", w),
		children: [b && /* @__PURE__ */ p("span", {
			id: ae,
			className: "ui-field-label text-xs font-medium",
			children: b
		}), /* @__PURE__ */ m("div", {
			className: "relative",
			ref: re,
			children: [
				/* @__PURE__ */ p("button", {
					type: "button",
					ref: ie,
					...se,
					onClick: de,
					"data-control-size": E,
					className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms]", "px-2 pr-7"),
					children: Q ? $ ? `${S(Q)} – ${S($)}` : S(Q) : /* @__PURE__ */ p("span", {
						className: "text-text-placeholder",
						children: x
					})
				}),
				/* @__PURE__ */ p(h, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
				k && /* @__PURE__ */ m("div", {
					ref: N,
					id: oe,
					role: "dialog",
					"aria-label": "Choose date range",
					className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
					children: [/* @__PURE__ */ p("div", {
						className: "mb-2 flex items-center justify-center",
						children: /* @__PURE__ */ p("span", {
							className: "text-text-tertiary text-2xs flex-1 text-center",
							"aria-live": "polite",
							children: K === "start" ? "Select start date" : "Select end date"
						})
					}), /* @__PURE__ */ p("div", {
						className: "ui-range-months flex w-max gap-4",
						children: (U ? [W, G] : [W]).map((e, t) => /* @__PURE__ */ p(c, {
							ref: t === 0 ? F : void 0,
							year: Math.floor(e / 12),
							month: e - Math.floor(e / 12) * 12,
							minDate: _,
							maxDate: v,
							rangeStart: J,
							rangeEnd: ue,
							hoverDate: K === "end" ? ce : null,
							onSelect: Z,
							onMonthChange: (e, n) => B(e * 12 + n - t),
							onHover: le
						}, t))
					})]
				})
			]
		})]
	});
}
//#endregion
export { _ as DateRangePicker };
