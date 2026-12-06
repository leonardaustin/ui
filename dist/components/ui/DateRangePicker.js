import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { usePopover as i } from "../../hooks/usePopover.js";
import { formatPickerDate as a } from "../../lib/calendar.js";
import { CalendarGrid as o } from "./CalendarGrid.js";
import { useLayoutEffect as s, useMemo as c, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { Calendar as p } from "lucide-react";
//#region src/components/ui/DateRangePicker.tsx
var ee = {
	start: null,
	end: null
};
function m({ controlSize: m, label: h, value: g, defaultValue: _ = ee, onValueChange: v, placeholder: y = "Select date range...", format: b = a, ref: x, className: te, ...ne }) {
	let re = n(m), [S, ie] = r({
		value: g,
		defaultValue: _,
		onChange: v
	}), { open: C, show: ae, close: w, rootRef: T, anchorRef: oe, triggerRef: E, popupRef: D, labelId: O, popupId: k, triggerAria: A } = i({
		haspopup: "dialog",
		labelled: !!h
	}), j = c(() => t(x, T), [x, T]), M = l(null), N = l(null), [P, F] = u(!0), I = /* @__PURE__ */ new Date(), [L, R] = u(S.start?.getFullYear() ?? I.getFullYear()), [z, B] = u(S.start?.getMonth() ?? I.getMonth()), V = z === 11 ? L + 1 : L, H = z === 11 ? 0 : z + 1;
	s(() => {
		let e = D.current, t = M.current, n = t?.parentElement, r = e?.ownerDocument.defaultView;
		if (!C || !e || !t || !n || !r) return;
		let i = e.ownerDocument, a = () => {
			let a = parseFloat(r.getComputedStyle(n).columnGap), o = e.offsetWidth - n.offsetWidth, s = 2 * t.offsetWidth + a + o + 16 > i.documentElement.clientWidth, c = i.activeElement;
			if (s && e.contains(c) && !t.contains(c)) {
				let e = c?.getAttribute("data-day");
				if (e) N.current = e, R(V), B(H);
				else {
					let e = c?.getAttribute("aria-label");
					Array.from(t.querySelectorAll("button")).find((t) => t.getAttribute("aria-label") === e)?.focus({ preventScroll: !0 });
				}
			}
			F(s);
		}, o = typeof ResizeObserver > "u" ? null : new ResizeObserver(a);
		o?.observe(e);
		let s = o ? 0 : r.requestAnimationFrame(a);
		return r.addEventListener("resize", a), () => {
			o?.disconnect(), r.cancelAnimationFrame(s), r.removeEventListener("resize", a);
		};
	}, [
		C,
		D,
		H,
		V
	]), s(() => {
		let e = N.current;
		!P || !e || (N.current = null, M.current?.querySelector(`[data-day="${e}"]`)?.focus({ preventScroll: !0 }));
	}, [P]);
	let [U, W] = u(null), [G, K] = u("start"), [q, J] = u(S.start), [Y, X] = u(S.end);
	function se() {
		if (C) {
			w("toggle");
			return;
		}
		J(S.start), X(S.end), K("start"), F(!0), S.start && (R(S.start.getFullYear()), B(S.start.getMonth())), ae();
	}
	function Z(e) {
		G === "start" ? (J(e), X(null), K("end")) : (q && e < q ? (X(q), J(e)) : X(e), K("start"), ie({
			start: q && e < q ? e : q,
			end: q && e < q ? q : e
		}), w("select"));
	}
	function ce() {
		z === 0 ? (R(L - 1), B(11)) : B(z - 1);
	}
	function le() {
		z === 11 ? (R(L + 1), B(0)) : B(z + 1);
	}
	let { start: Q, end: $ } = S;
	return /* @__PURE__ */ f("div", {
		...ne,
		ref: j,
		className: e("flex flex-col gap-1.5", te),
		children: [h && /* @__PURE__ */ d("span", {
			id: O,
			className: "ui-field-label text-xs font-medium",
			children: h
		}), /* @__PURE__ */ f("div", {
			className: "relative",
			ref: oe,
			children: [
				/* @__PURE__ */ d("button", {
					type: "button",
					ref: E,
					...A,
					onClick: se,
					"data-control-size": re,
					className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms]", "px-2 pr-7"),
					children: Q ? $ ? `${b(Q)} – ${b($)}` : b(Q) : /* @__PURE__ */ d("span", {
						className: "text-text-placeholder",
						children: y
					})
				}),
				/* @__PURE__ */ d(p, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
				C && /* @__PURE__ */ f("div", {
					ref: D,
					id: k,
					role: "dialog",
					"aria-label": "Choose date range",
					className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
					children: [/* @__PURE__ */ f("div", {
						className: "mb-2 flex items-center justify-between",
						children: [
							/* @__PURE__ */ d("button", {
								type: "button",
								onClick: ce,
								"aria-label": "Previous month",
								className: e("text-text-tertiary hover:text-text-primary hover:bg-bg-hover h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]", P ? "hidden" : "flex"),
								children: /* @__PURE__ */ d("span", {
									className: "text-xs",
									children: "‹"
								})
							}),
							/* @__PURE__ */ d("span", {
								className: "text-text-tertiary text-2xs flex-1 text-center",
								"aria-live": "polite",
								children: G === "start" ? "Select start date" : "Select end date"
							}),
							/* @__PURE__ */ d("button", {
								type: "button",
								onClick: le,
								"aria-label": "Next month",
								className: e("text-text-tertiary hover:text-text-primary hover:bg-bg-hover h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]", P ? "hidden" : "flex"),
								children: /* @__PURE__ */ d("span", {
									className: "text-xs",
									children: "›"
								})
							})
						]
					}), /* @__PURE__ */ f("div", {
						className: "flex w-max gap-4",
						children: [/* @__PURE__ */ d(o, {
							ref: M,
							year: L,
							month: z,
							rangeStart: q,
							rangeEnd: Y,
							hoverDate: G === "end" ? U : null,
							onSelect: Z,
							onMonthChange: (e, t) => {
								R(e), B(t);
							},
							onHover: W
						}), !P && /* @__PURE__ */ d(o, {
							year: V,
							month: H,
							rangeStart: q,
							rangeEnd: Y,
							hoverDate: G === "end" ? U : null,
							onSelect: Z,
							onMonthChange: (e, t) => {
								t === 0 ? (R(e - 1), B(11)) : (R(e), B(t - 1));
							},
							onHover: W
						})]
					})]
				})
			]
		})]
	});
}
//#endregion
export { m as DateRangePicker };
