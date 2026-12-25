import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { mergeRefs as i } from "../../lib/mergeRefs.js";
import { useControllableState as a } from "../../hooks/useControllableState.js";
import { useControlName as o } from "./useNamedControl.js";
import { usePopover as s } from "../../hooks/usePopover.js";
import { MONTHS_SHORT as c } from "../../lib/months.js";
import { calendarDateFromParts as l, calendarDateParts as u } from "../../lib/calendar.js";
import { CalendarGrid as ee } from "./CalendarGrid.js";
import { useId as d, useMemo as te, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { Calendar as ne } from "lucide-react";
//#region src/components/ui/DateTimePicker.tsx
function h(e) {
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
function re(e, t) {
	return t === "AM" ? e === 12 ? 0 : e : e === 12 ? 12 : e + 12;
}
function ie(e, t) {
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
	let n = c[e.getMonth()], r = e.getDate(), i = e.getFullYear(), { hour12: a, period: o } = h(e.getHours());
	return `${n} ${r}, ${i} ${a}:${String(e.getMinutes()).padStart(2, "0")} ${o}`;
}
function g(e) {
	return String(e).padStart(2, "0");
}
function _({ value: e, defaultValue: n = null, onValueChange: r, ...i }) {
	t("DateTimePicker", i.className);
	let [o, s] = a({
		value: e,
		defaultValue: n,
		onChange: r
	});
	return /* @__PURE__ */ p(v, {
		...i,
		value: o,
		onValueChange: s
	}, i.timeZone ?? "browser-local");
}
function v({ label: t, "aria-label": a, "aria-labelledby": c, timeZone: _, value: v, onValueChange: y, placeholder: b = "Select date & time...", ref: x, className: ae, ...S }) {
	let C = r(), { open: w, show: oe, close: T, rootRef: E, anchorRef: D, triggerRef: O, popupRef: k, labelId: A, popupId: se, triggerAria: j } = s({
		haspopup: "dialog",
		labelled: !!t
	}), M = o("DateTimePicker", t, a, c) || a && A, ce = te(() => i(x, E), [x, E]), [N, P] = f(null), [F, I] = f(!1), [L, R] = f("reject"), z = d(), B = u(v ?? /* @__PURE__ */ new Date(), _), V = v ? h(u(v, _).hour) : {
		hour12: 12,
		period: "PM"
	}, [H, U] = f(B.year), [W, G] = f(B.month - 1), [K, q] = f(String(V.hour12)), [J, Y] = f(v ? g(u(v, _).minute) : "00"), [X, Z] = f(V.period), [Q, $] = f(v);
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
		let e = n(parseInt(K, 10) || 12, 1, 12), t = n(parseInt(J, 10) || 0, 0, 59), r = re(e, X), i = {
			...u(Q, _),
			hour: r,
			minute: t,
			second: 0,
			millisecond: 0
		}, a = v ? u(v, _) : null, o;
		try {
			o = L === "reject" && v && a && [
				"year",
				"month",
				"day",
				"hour",
				"minute"
			].every((e) => a[e] === i[e]) ? new Date(v) : l(i, _, L);
			let e = u(o, _);
			if (e.hour !== r || e.minute !== t || e.day !== i.day) throw RangeError("This time does not exist in the selected timezone");
		} catch (e) {
			let t = e instanceof Error ? e.message : "Invalid date and time";
			P(t), I(t.includes("twice"));
			return;
		}
		P(null), y(o), T("select");
	}
	function fe() {
		if (w) {
			T("toggle");
			return;
		}
		if (v) {
			U(u(v, _).year), G(u(v, _).month - 1), $(v);
			let e = h(u(v, _).hour);
			q(String(e.hour12)), Z(e.period), Y(g(u(v, _).minute));
		}
		P(null);
		let e = !1;
		if (v && _) try {
			l(u(v, _), _, "reject");
		} catch (t) {
			e = t instanceof Error && t.message.includes("twice");
		}
		I(e), R("reject"), oe();
	}
	return /* @__PURE__ */ m("div", {
		...S,
		ref: ce,
		className: e("flex flex-col gap-1.5", ae),
		children: [
			t && /* @__PURE__ */ p("span", {
				id: A,
				className: "ui-field-label text-xs font-medium",
				children: t
			}),
			!t && a && /* @__PURE__ */ p("span", {
				hidden: !0,
				id: A,
				children: a
			}),
			/* @__PURE__ */ m("div", {
				className: "relative",
				ref: D,
				children: [
					/* @__PURE__ */ p("button", {
						type: "button",
						ref: O,
						...j,
						"aria-labelledby": M ? `${M} ${j.id}` : j["aria-labelledby"],
						onClick: fe,
						"data-control-size": C,
						className: e("ui-sized-control flex h-7 w-full cursor-pointer items-center rounded-md text-xs", "bg-bg-secondary border-control text-text-primary border", "hover:bg-bg-hover", "transition-colors duration-[100ms]", "px-2 pr-7"),
						children: v ? ie(v, _) : /* @__PURE__ */ p("span", {
							className: "text-text-placeholder",
							children: b
						})
					}),
					/* @__PURE__ */ p(ne, { className: "text-text-tertiary pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2" }),
					w && /* @__PURE__ */ m("div", {
						ref: k,
						id: se,
						role: "dialog",
						"aria-label": "Choose date and time",
						className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] rounded-md border shadow-lg", "p-3"),
						children: [
							/* @__PURE__ */ p(ee, {
								timeZone: _,
								year: H,
								month: W,
								selected: Q,
								onSelect: le,
								onMonthChange: (e, t) => {
									U(e), G(t);
								}
							}),
							_ && /* @__PURE__ */ p("p", {
								className: "text-text-tertiary text-2xs",
								children: _
							}),
							N && /* @__PURE__ */ p("p", {
								id: z,
								role: "alert",
								className: "text-danger-fg text-xs",
								children: N
							}),
							F && /* @__PURE__ */ m("select", {
								"aria-label": "Repeated time occurrence",
								value: L,
								onChange: (e) => R(e.target.value),
								className: "bg-bg-secondary text-text-primary border-control rounded-md border text-xs",
								children: [
									/* @__PURE__ */ p("option", {
										value: "reject",
										children: N ? "Choose an occurrence" : "Keep current occurrence"
									}),
									/* @__PURE__ */ p("option", {
										value: "earlier",
										children: "First occurrence (earlier instant)"
									}),
									/* @__PURE__ */ p("option", {
										value: "later",
										children: "Second occurrence (later instant)"
									})
								]
							}),
							/* @__PURE__ */ m("div", {
								className: "border-border mt-3 flex items-center gap-2 border-t pt-3",
								children: [
									/* @__PURE__ */ p("span", {
										className: "text-text-secondary text-2xs font-medium",
										children: "Time"
									}),
									/* @__PURE__ */ m("div", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ p("input", {
												type: "text",
												inputMode: "numeric",
												maxLength: 2,
												value: K,
												onChange: (e) => ue(e.target.value),
												"aria-label": "Hour",
												"aria-invalid": !!N || void 0,
												"aria-describedby": N ? z : void 0,
												className: "ui-text-field bg-bg-secondary border-control text-text-primary focus:border-accent h-6 w-8 rounded-md border text-center text-xs"
											}),
											/* @__PURE__ */ p("span", {
												className: "text-text-tertiary text-xs",
												children: ":"
											}),
											/* @__PURE__ */ p("input", {
												type: "text",
												inputMode: "numeric",
												maxLength: 2,
												value: J,
												onChange: (e) => Y(e.target.value.replace(/\D/g, "").slice(0, 2)),
												"aria-label": "Minute",
												"aria-invalid": !!N || void 0,
												"aria-describedby": N ? z : void 0,
												className: "ui-text-field bg-bg-secondary border-control text-text-primary focus:border-accent h-6 w-8 rounded-md border text-center text-xs"
											})
										]
									}),
									/* @__PURE__ */ m("div", {
										className: "border-control inline-flex overflow-hidden rounded-md border",
										role: "group",
										"aria-label": "Time period",
										children: [/* @__PURE__ */ p("button", {
											type: "button",
											onClick: () => Z("AM"),
											"aria-pressed": X === "AM",
											className: e("text-2xs cursor-pointer px-2 py-0.5 font-medium transition-colors duration-[100ms]", X === "AM" ? "bg-accent text-text-on-accent" : "bg-bg-secondary text-text-secondary hover:bg-bg-hover"),
											children: "AM"
										}), /* @__PURE__ */ p("button", {
											type: "button",
											onClick: () => Z("PM"),
											"aria-pressed": X === "PM",
											className: e("text-2xs cursor-pointer px-2 py-0.5 font-medium transition-colors duration-[100ms]", X === "PM" ? "bg-accent text-text-on-accent" : "bg-bg-secondary text-text-secondary hover:bg-bg-hover"),
											children: "PM"
										})]
									}),
									/* @__PURE__ */ p("button", {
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
export { _ as DateTimePicker };
