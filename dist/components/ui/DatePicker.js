import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { useControlSize as i } from "../../providers/ControlSizeContext.js";
import { usePopover as a } from "../../hooks/usePopover.js";
import { useControlName as o } from "./useNamedControl.js";
import { useControllableState as s } from "../../hooks/useControllableState.js";
import { formatPickerDate as c } from "../../lib/calendar.js";
import { pickerMonth as l } from "../../lib/pickerMonth.js";
import { CalendarGrid as u } from "./CalendarGrid.js";
import { useMemo as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { Calendar as h } from "lucide-react";
//#region src/components/ui/DatePicker.tsx
function g({ minDate: g, maxDate: _, label: v, "aria-label": y, "aria-labelledby": b, timeZone: x, value: S, defaultValue: C = null, onValueChange: w, placeholder: T = "Select date...", format: E, ref: D, ...O }) {
	t("DatePicker", O.className);
	let k = i(), [A, j] = s({
		value: S,
		defaultValue: C,
		onChange: w
	}), { open: M, show: N, close: P, rootRef: F, anchorRef: I, triggerRef: L, popupRef: R, labelId: z, popupId: B, triggerAria: V } = a({
		haspopup: "dialog",
		labelled: !!v
	}), H = o("DatePicker", v, y, b) || y && z, [U, W] = f(() => l(A ?? /* @__PURE__ */ new Date(), x)), G = n(U, g ? l(g, x) : -Infinity, _ ? l(_, x) : Infinity);
	function K(e) {
		j(e), P("select");
	}
	function q() {
		if (M) {
			P("toggle");
			return;
		}
		A && W(l(A, x)), N();
	}
	let J = d(() => r(F, D), [F, D]);
	return /* @__PURE__ */ m("div", {
		...O,
		className: e("flex flex-col gap-1.5", O.className),
		ref: J,
		children: [
			v && /* @__PURE__ */ p("span", {
				id: z,
				className: "ui-field-label text-xs font-medium",
				children: v
			}),
			!v && y && /* @__PURE__ */ p("span", {
				hidden: !0,
				id: z,
				children: y
			}),
			/* @__PURE__ */ m("div", {
				className: "relative",
				ref: I,
				children: [
					/* @__PURE__ */ p("button", {
						type: "button",
						ref: L,
						...V,
						"aria-labelledby": H ? `${H} ${V.id}` : V["aria-labelledby"],
						onClick: q,
						"data-control-size": k,
						className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms]", "px-2 pr-7"),
						children: A ? E ? E(A) : c(A, x) : /* @__PURE__ */ p("span", {
							className: "text-text-placeholder",
							children: T
						})
					}),
					/* @__PURE__ */ p(h, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
					M && /* @__PURE__ */ p("div", {
						ref: R,
						id: B,
						role: "dialog",
						"aria-label": "Choose date",
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
						children: /* @__PURE__ */ p(u, {
							timeZone: x,
							minDate: g,
							maxDate: _,
							year: Math.floor(G / 12),
							month: G - Math.floor(G / 12) * 12,
							selected: A,
							onSelect: K,
							onMonthChange: (e, t) => W(e * 12 + t)
						})
					})
				]
			})
		]
	});
}
//#endregion
export { g as DatePicker };
