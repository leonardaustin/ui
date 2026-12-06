import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { clamp as n } from "../../lib/math.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { useControllableState as i } from "../../hooks/useControllableState.js";
import { usePopover as a } from "../../hooks/usePopover.js";
import { formatPickerDate as o } from "../../lib/calendar.js";
import { pickerMonth as s } from "../../lib/pickerMonth.js";
import { CalendarGrid as c } from "./CalendarGrid.js";
import { useMemo as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { Calendar as p } from "lucide-react";
//#region src/components/ui/DatePicker.tsx
function m({ minDate: m, maxDate: h, controlSize: g, label: _, timeZone: v, value: y, defaultValue: b = null, onValueChange: x, placeholder: S = "Select date...", format: C, ref: w, ...T }) {
	let E = r(g), [D, O] = i({
		value: y,
		defaultValue: b,
		onChange: x
	}), { open: k, show: A, close: j, rootRef: M, anchorRef: N, triggerRef: P, popupRef: F, labelId: I, popupId: L, triggerAria: R } = a({
		haspopup: "dialog",
		labelled: !!_
	}), [z, B] = u(() => s(D ?? /* @__PURE__ */ new Date(), v)), V = n(z, m ? s(m, v) : -Infinity, h ? s(h, v) : Infinity);
	function H(e) {
		O(e), j("select");
	}
	function U() {
		if (k) {
			j("toggle");
			return;
		}
		D && B(s(D, v)), A();
	}
	let W = l(() => t(M, w), [M, w]);
	return /* @__PURE__ */ f("div", {
		...T,
		className: e("flex flex-col gap-1.5", T.className),
		ref: W,
		children: [_ && /* @__PURE__ */ d("span", {
			id: I,
			className: "ui-field-label text-xs font-medium",
			children: _
		}), /* @__PURE__ */ f("div", {
			className: "relative",
			ref: N,
			children: [
				/* @__PURE__ */ d("button", {
					type: "button",
					ref: P,
					...R,
					onClick: U,
					"data-control-size": E,
					className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms]", "px-2 pr-7"),
					children: D ? C ? C(D) : o(D, v) : /* @__PURE__ */ d("span", {
						className: "text-text-placeholder",
						children: S
					})
				}),
				/* @__PURE__ */ d(p, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
				k && /* @__PURE__ */ d("div", {
					ref: F,
					id: L,
					role: "dialog",
					"aria-label": "Choose date",
					className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
					children: /* @__PURE__ */ d(c, {
						timeZone: v,
						minDate: m,
						maxDate: h,
						year: Math.floor(V / 12),
						month: V - Math.floor(V / 12) * 12,
						selected: D,
						onSelect: H,
						onMonthChange: (e, t) => B(e * 12 + t)
					})
				})
			]
		})]
	});
}
//#endregion
export { m as DatePicker };
