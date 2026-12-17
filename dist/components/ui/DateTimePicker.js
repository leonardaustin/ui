import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { useControlSize as i } from "../../providers/ControlSizeContext.js";
import { usePopover as a } from "../../hooks/usePopover.js";
import { useControlName as o } from "./useNamedControl.js";
import { useControllableState as s } from "../../hooks/useControllableState.js";
import { MONTHS_SHORT as c } from "../../lib/months.js";
import { calendarDateFromParts as l, calendarDateParts as u } from "../../lib/calendar.js";
import { CalendarGrid as ee } from "./CalendarGrid.js";
import { useId as te, useMemo as ne, useState as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
import { Calendar as re } from "lucide-react";
//#region src/components/ui/DateTimePicker.tsx
function m(e) {
	return e === 0 ? {
		hour12: 12,
		period: "AM"
	} : e < 12 ? {
		hour12: e,
		period: "AM"
	} : e === 12 ? {
		hour12: 12,
		period: "PM"
	} : {
		hour12: e - 12,
		period: "PM"
	};
}
function ie(e, t) {
	return t === "AM" ? e === 12 ? 0 : e : e === 12 ? 12 : e + 12;
}
function ae(e, t) {
	if (t) return new Intl.DateTimeFormat("en-GB", {
		timeZone: t,
		day: "numeric",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		timeZoneName: "short",
		hourCycle: "h23"
	}).format(e);
	let n = c[e.getMonth()], r = e.getDate(), i = e.getFullYear(), { hour12: a, period: o } = m(e.getHours());
	return `${n} ${r}, ${i} ${a}:${String(e.getMinutes()).padStart(2, "0")} ${o}`;
}
function h(e) {
	return String(e).padStart(2, "0");
}
function g({ value: e, defaultValue: n = null, onValueChange: r, ...i }) {
	t("DateTimePicker", i.className);
	let [a, o] = s({
		value: e,
		defaultValue: n,
		onChange: r
	});
	return /* @__PURE__ */ f(_, {
		...i,
		value: a,
		onValueChange: o
	}, i.timeZone ?? "browser-local");
}
function _({ label: t, "aria-label": s, "aria-labelledby": c, timeZone: g, value: _, onValueChange: v, placeholder: y = "Select date & time...", ref: b, className: x, ...S }) {
	let C = i(), { open: w, show: oe, close: T, rootRef: E, anchorRef: D, triggerRef: O, popupRef: k, labelId: A, popupId: se, triggerAria: j } = a({
		haspopup: "dialog",
		labelled: !!t
	}), M = o("DateTimePicker", t, s, c) || s && A, ce = ne(() => r(b, E), [b, E]), [N, P] = d(null), [F, I] = d(!1), [L, R] = d("reject"), z = te(), B = u(_ ?? /* @__PURE__ */ new Date(), g), V = _ ? m(u(_, g).hour) : {
		hour12: 12,
		period: "PM"
	}, [H, U] = d(B.year), [W, G] = d(B.month - 1), [K, q] = d(String(V.hour12)), [J, Y] = d(_ ? h(u(_, g).minute) : "00"), [X, Z] = d(V.period), [Q, $] = d(_);
	function le(e) {
		$(e);
	}
	function ue(e) {
		let t = e.replace(/\D/g, "").slice(0, 2);
		q(t);
		let n = parseInt(t, 10);
		!isNaN(n) && n >= 13 && n <= 23 ? (q(String(n - 12)), Z("PM")) : n === 0 && (q("12"), Z("AM"));
	}
	function de() {
		if (!Q) return;
		let e = n(parseInt(K, 10) || 12, 1, 12), t = n(parseInt(J, 10) || 0, 0, 59), r = ie(e, X), i = {
			...u(Q, g),
			hour: r,
			minute: t,
			second: 0,
			millisecond: 0
		}, a = _ ? u(_, g) : null, o;
		try {
			o = L === "reject" && _ && a && [
				"year",
				"month",
				"day",
				"hour",
				"minute"
			].every((e) => a[e] === i[e]) ? new Date(_) : l(i, g, L);
			let e = u(o, g);
			if (e.hour !== r || e.minute !== t || e.day !== i.day) throw RangeError("This time does not exist in the selected timezone");
		} catch (e) {
			let t = e instanceof Error ? e.message : "Invalid date and time";
			P(t), I(t.includes("twice"));
			return;
		}
		P(null), v(o), T("select");
	}
	function fe() {
		if (w) {
			T("toggle");
			return;
		}
		if (_) {
			U(u(_, g).year), G(u(_, g).month - 1), $(_);
			let e = m(u(_, g).hour);
			q(String(e.hour12)), Z(e.period), Y(h(u(_, g).minute));
		}
		P(null);
		let e = !1;
		if (_ && g) try {
			l(u(_, g), g, "reject");
		} catch (t) {
			e = t instanceof Error && t.message.includes("twice");
		}
		I(e), R("reject"), oe();
	}
	return /* @__PURE__ */ p("div", {
		...S,
		ref: ce,
		className: e("flex flex-col gap-1.5", x),
		children: [
			t && /* @__PURE__ */ f("span", {
				id: A,
				className: "ui-field-label text-xs font-medium",
				children: t
			}),
			!t && s && /* @__PURE__ */ f("span", {
				hidden: !0,
				id: A,
				children: s
			}),
			/* @__PURE__ */ p("div", {
				className: "relative",
				ref: D,
				children: [
					/* @__PURE__ */ f("button", {
						type: "button",
						ref: O,
						...j,
						"aria-labelledby": M ? `${M} ${j.id}` : j["aria-labelledby"],
						onClick: fe,
						"data-control-size": C,
						className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-border text-text-primary border", "hover:bg-bg-hover hover:border-border-strong", "transition-colors duration-[100ms]", "px-2 pr-7"),
						children: _ ? ae(_, g) : /* @__PURE__ */ f("span", {
							className: "text-text-placeholder",
							children: y
						})
					}),
					/* @__PURE__ */ f(re, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
					w && /* @__PURE__ */ p("div", {
						ref: k,
						id: se,
						role: "dialog",
						"aria-label": "Choose date and time",
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
						children: [
							/* @__PURE__ */ f(ee, {
								timeZone: g,
								year: H,
								month: W,
								selected: Q,
								onSelect: le,
								onMonthChange: (e, t) => {
									U(e), G(t);
								}
							}),
							g && /* @__PURE__ */ f("p", {
								className: "text-text-tertiary text-2xs",
								children: g
							}),
							N && /* @__PURE__ */ f("p", {
								id: z,
								role: "alert",
								className: "text-danger-fg text-xs",
								children: N
							}),
							F && /* @__PURE__ */ p("select", {
								"aria-label": "Repeated time occurrence",
								value: L,
								onChange: (e) => R(e.target.value),
								className: "bg-bg-secondary text-text-primary border-border rounded-md border text-xs",
								children: [
									/* @__PURE__ */ f("option", {
										value: "reject",
										children: N ? "Choose an occurrence" : "Keep current occurrence"
									}),
									/* @__PURE__ */ f("option", {
										value: "earlier",
										children: "First occurrence (earlier instant)"
									}),
									/* @__PURE__ */ f("option", {
										value: "later",
										children: "Second occurrence (later instant)"
									})
								]
							}),
							/* @__PURE__ */ p("div", {
								className: "border-border mt-3 flex items-center gap-2 border-t pt-3",
								children: [
									/* @__PURE__ */ f("span", {
										className: "text-text-secondary text-2xs font-medium",
										children: "Time"
									}),
									/* @__PURE__ */ p("div", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ f("input", {
												type: "text",
												inputMode: "numeric",
												maxLength: 2,
												value: K,
												onChange: (e) => ue(e.target.value),
												"aria-label": "Hour",
												"aria-invalid": !!N || void 0,
												"aria-describedby": N ? z : void 0,
												className: "bg-bg-secondary border-border text-text-primary focus:border-accent h-6 w-8 rounded-md border text-center text-xs focus:outline-none"
											}),
											/* @__PURE__ */ f("span", {
												className: "text-text-tertiary text-xs",
												children: ":"
											}),
											/* @__PURE__ */ f("input", {
												type: "text",
												inputMode: "numeric",
												maxLength: 2,
												value: J,
												onChange: (e) => Y(e.target.value.replace(/\D/g, "").slice(0, 2)),
												"aria-label": "Minute",
												"aria-invalid": !!N || void 0,
												"aria-describedby": N ? z : void 0,
												className: "bg-bg-secondary border-border text-text-primary focus:border-accent h-6 w-8 rounded-md border text-center text-xs focus:outline-none"
											})
										]
									}),
									/* @__PURE__ */ p("div", {
										className: "border-border inline-flex overflow-hidden rounded-md border",
										role: "group",
										"aria-label": "Time period",
										children: [/* @__PURE__ */ f("button", {
											type: "button",
											onClick: () => Z("AM"),
											"aria-pressed": X === "AM",
											className: e("text-2xs cursor-pointer px-2 py-0.5 font-medium transition-colors duration-[100ms]", X === "AM" ? "bg-accent text-text-on-accent" : "bg-bg-secondary text-text-secondary hover:bg-bg-hover"),
											children: "AM"
										}), /* @__PURE__ */ f("button", {
											type: "button",
											onClick: () => Z("PM"),
											"aria-pressed": X === "PM",
											className: e("text-2xs cursor-pointer px-2 py-0.5 font-medium transition-colors duration-[100ms]", X === "PM" ? "bg-accent text-text-on-accent" : "bg-bg-secondary text-text-secondary hover:bg-bg-hover"),
											children: "PM"
										})]
									}),
									/* @__PURE__ */ f("button", {
										type: "button",
										onClick: de,
										disabled: !Q,
										className: e("ml-auto h-6 rounded-md px-3 text-xs font-medium transition-colors duration-[100ms]", Q ? "bg-accent text-text-on-accent hover:bg-accent-hover cursor-pointer" : "bg-bg-hover text-text-disabled cursor-not-allowed"),
										children: "Apply"
									})
								]
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { g as DateTimePicker };
