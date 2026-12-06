import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { usePopover as i } from "../../hooks/usePopover.js";
import { formatPickerDate as a } from "../../lib/calendar.js";
import { CalendarGrid as o } from "./CalendarGrid.js";
import { useMemo as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { Calendar as d } from "lucide-react";
//#region src/components/ui/DateRangePicker.tsx
var f = {
	start: null,
	end: null
};
function p({ controlSize: p, label: m, value: h, defaultValue: g = f, onValueChange: _, placeholder: v = "Select date range...", format: y = a, ref: b, className: x, ...S }) {
	let C = n(p), [w, T] = r({
		value: h,
		defaultValue: g,
		onChange: _
	}), { open: E, show: D, close: O, rootRef: k, anchorRef: ee, triggerRef: te, popupRef: A, labelId: j, popupId: M, triggerAria: N } = i({
		haspopup: "dialog",
		labelled: !!m
	}), P = s(() => t(b, k), [b, k]), F = /* @__PURE__ */ new Date(), [I, L] = c(w.start?.getFullYear() ?? F.getFullYear()), [R, z] = c(w.start?.getMonth() ?? F.getMonth()), [B, V] = c(null), [H, U] = c("start"), [W, G] = c(w.start), [K, q] = c(w.end), J = R === 11 ? I + 1 : I, Y = R === 11 ? 0 : R + 1;
	function X() {
		if (E) {
			O("toggle");
			return;
		}
		G(w.start), q(w.end), U("start"), w.start && (L(w.start.getFullYear()), z(w.start.getMonth())), D();
	}
	function Z(e) {
		H === "start" ? (G(e), q(null), U("end")) : (W && e < W ? (q(W), G(e)) : q(e), U("start"), T({
			start: W && e < W ? e : W,
			end: W && e < W ? W : e
		}), O("select"));
	}
	function ne() {
		R === 0 ? (L(I - 1), z(11)) : z(R - 1);
	}
	function re() {
		R === 11 ? (L(I + 1), z(0)) : z(R + 1);
	}
	let { start: Q, end: $ } = w;
	return /* @__PURE__ */ u("div", {
		...S,
		ref: P,
		className: e("flex flex-col gap-1.5", x),
		children: [m && /* @__PURE__ */ l("span", {
			id: j,
			className: "ui-field-label text-xs font-medium",
			children: m
		}), /* @__PURE__ */ u("div", {
			className: "relative",
			ref: ee,
			children: [
				/* @__PURE__ */ l("button", {
					type: "button",
					ref: te,
					...N,
					onClick: X,
					"data-control-size": C,
					className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms]", "px-2 pr-7"),
					children: Q ? $ ? `${y(Q)} – ${y($)}` : y(Q) : /* @__PURE__ */ l("span", {
						className: "text-text-placeholder",
						children: v
					})
				}),
				/* @__PURE__ */ l(d, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
				E && /* @__PURE__ */ u("div", {
					ref: A,
					id: M,
					role: "dialog",
					"aria-label": "Choose date range",
					className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
					children: [/* @__PURE__ */ u("div", {
						className: "mb-2 flex items-center justify-between",
						children: [
							/* @__PURE__ */ l("button", {
								type: "button",
								onClick: ne,
								"aria-label": "Previous month",
								className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]",
								children: /* @__PURE__ */ l("span", {
									className: "text-xs",
									children: "‹"
								})
							}),
							/* @__PURE__ */ l("span", {
								className: "text-text-tertiary text-2xs",
								"aria-live": "polite",
								children: H === "start" ? "Select start date" : "Select end date"
							}),
							/* @__PURE__ */ l("button", {
								type: "button",
								onClick: re,
								"aria-label": "Next month",
								className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]",
								children: /* @__PURE__ */ l("span", {
									className: "text-xs",
									children: "›"
								})
							})
						]
					}), /* @__PURE__ */ u("div", {
						className: "flex gap-4",
						children: [/* @__PURE__ */ l(o, {
							year: I,
							month: R,
							rangeStart: W,
							rangeEnd: K,
							hoverDate: H === "end" ? B : null,
							onSelect: Z,
							onMonthChange: (e, t) => {
								L(e), z(t);
							},
							onHover: V
						}), /* @__PURE__ */ l(o, {
							year: J,
							month: Y,
							rangeStart: W,
							rangeEnd: K,
							hoverDate: H === "end" ? B : null,
							onSelect: Z,
							onMonthChange: (e, t) => {
								t === 0 ? (L(e - 1), z(11)) : (L(e), z(t - 1));
							},
							onHover: V
						})]
					})]
				})
			]
		})]
	});
}
//#endregion
export { p as DateRangePicker };
