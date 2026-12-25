import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t, warnOnce as n } from "../../lib/dev.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { RadioPill as i } from "./RadioPill.js";
import { InternalButton as a } from "./InternalButton.js";
import { InternalSelect as ee } from "./SelectListbox.js";
import { createCalendarDateMath as te, formatTimeRange as o, isTimeGridView as ne, parseTime as s, rangesOverlap as re, resourceIdsOf as ie } from "../../lib/calendar.js";
import { CalendarContext as ae } from "./calendar/context.js";
import { AgendaView as oe } from "./calendar/AgendaView.js";
import { MonthView as se } from "./calendar/MonthView.js";
import { TimeGrid as ce } from "./calendar/TimeGrid.js";
import { TimelineView as le } from "./calendar/TimelineView.js";
import { DEFAULT_CALENDAR_LABELS as c } from "./calendar/types.js";
import { useEffect as l, useId as ue, useLayoutEffect as de, useMemo as u, useRef as fe, useState as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
import { ChevronLeft as pe, ChevronRight as me, Loader2 as he } from "lucide-react";
//#region src/components/ui/Calendar.tsx
var ge = [
	"day",
	"threeDay",
	"week",
	"month",
	"agenda"
];
function m() {
	return /* @__PURE__ */ new Date();
}
function _e(e) {
	let [t, n] = d(m);
	return l(() => {
		if (e) return;
		let t = setInterval(() => n(m()), 3e4);
		return () => clearInterval(t);
	}, [e]), e ?? t;
}
function ve(e) {
	let [t, n] = d(null);
	return l(() => {
		let t = e.current;
		if (!t || typeof ResizeObserver > "u") return;
		let r = new ResizeObserver((e) => {
			n(e[0]?.contentRect.width ?? null);
		});
		return r.observe(t), () => r.disconnect();
	}, [e]), t;
}
function h(e, t, r) {
	try {
		return s(t);
	} catch {
		let i = `[Calendar] Invalid ${e} "${t}", expected HH:mm; using the default.`;
		return n(i, i), r;
	}
}
function g({ events: s = [], availability: g, resources: _ = [], view: ye, defaultView: be = "week", onViewChange: xe, views: v = ge, date: Se, defaultDate: Ce, onDateChange: we, onRangeChange: Te, weekStartsOn: y = 1, workWeekDays: Ee, agendaDays: De = 7, slotMinTime: Oe = "07:00", slotMaxTime: b = "20:00", slotDuration: ke = 15, slotLabelInterval: Ae = 60, sharedTimeAxis: x = !1, hourHeight: je = 48, timelineHourWidth: Me = 96, resourceMinWidth: Ne = 120, scrollToTime: S, scrollAlign: Pe = "start", now: Fe, nowIndicator: Ie = !0, editLayer: C = "events", readOnly: w = !1, selectable: Le, clickCreateDuration: Re = 30, shadeOutsideAvailability: ze = !0, onCreate: T, onEventClick: E, onEventChange: Be, onAvailabilityClick: Ve, onAvailabilityChange: He, validate: Ue, onInvalidChange: We, onDateClick: Ge, renderEvent: Ke, monthMaxEvents: qe, agendaShowAvailability: Je = !0, display: D, narrowView: Ye = "day", narrowWidth: Xe = 640, locale: O = "en-GB", timeZone: k, hour12: Ze = !1, labels: A, toolbar: Qe = !0, toolbarActions: $e, loading: et = !1, className: tt, "aria-label": nt, ref: rt, ...it }) {
	t("Calendar", tt);
	let j = u(() => te(k), [k]), { addDays: at, formatLongDate: M, formatRangeTitle: ot, getVisibleDays: st, minutesOfDay: ct, shiftDate: lt } = j, ut = fe(null), dt = u(() => r(ut, rt), [rt]), ft = ue(), pt = _e(Fe), N = ve(ut), [mt, ht] = d(be), [gt, _t] = d(() => Ce ?? m()), vt = ye ?? mt, P = Se ?? gt, yt = (e) => {
		ye === void 0 && ht(e), xe?.(e);
	}, F = (e) => {
		Se === void 0 && _t(e), we?.(e);
	}, bt = N !== null && N < Xe, I = (e) => bt && Ye && ne(e) && e !== "day" ? Ye : e, L = I(vt), R = u(() => ({
		...c,
		...A,
		views: {
			...c.views,
			...A?.views
		},
		status: {
			...c.status,
			...A?.status
		}
	}), [A]), z = u(() => ({
		weekStartsOn: y,
		workWeekDays: Ee,
		agendaDays: De
	}), [
		y,
		Ee,
		De
	]), xt = P.getTime(), B = u(() => st(L, new Date(xt), z), [
		L,
		xt,
		z,
		st
	]), St = B[0], Ct = at(B[B.length - 1], 1), V = St.getTime(), H = Ct.getTime(), wt = fe(Te);
	de(() => {
		wt.current = Te;
	}), l(() => {
		wt.current?.({
			start: new Date(V),
			end: new Date(H),
			view: L
		});
	}, [
		V,
		H,
		L
	]);
	let U = u(() => s.filter((e) => re(e.start.getTime(), Math.max(e.end.getTime(), e.start.getTime() + 1), V, H)), [
		s,
		V,
		H
	]), W = u(() => (g ?? []).filter((e) => re(e.start.getTime(), e.end.getTime(), V, H)), [
		g,
		V,
		H
	]), G = h("slotMinTime", Oe, 0), K = h("slotMaxTime", b, 1440);
	if (K <= G) {
		let e = `[Calendar] slotMaxTime "${b}" must be after slotMinTime "${Oe}"; showing the whole day.`;
		n(e, e);
	}
	let q = u(() => K > G ? {
		min: G,
		max: K
	} : {
		min: 0,
		max: 1440
	}, [G, K]), Tt = Math.max(1, Math.round(ke)), J;
	if (S) J = h("scrollToTime", S, q.min);
	else {
		let e = W.filter((e) => (e.kind ?? "available") === "available").map((e) => k ? j.parts(e.start).hour * 60 + j.parts(e.start).minute : ct(e.start)).filter((e) => e >= q.min && e < q.max);
		e.length && (J = Math.min(...e));
	}
	let Y = u(() => new Map(_.map((e) => [e.id, e])), [_]), X = ot(L, P, {
		...z,
		locale: O
	}), Et = {
		locale: O,
		hour12: Ze,
		timeZone: k
	}, Dt = (e) => {
		let t = Y.get(ie(e.resourceId)[0] ?? "");
		return e.tone ?? t?.tone;
	}, Z = (e) => {
		let t = ie(e).map((e) => Y.get(e)?.title).filter(Boolean);
		return t.length ? `, ${t.join(", ")}` : "";
	}, Ot = (e) => e.status && e.status !== "confirmed" ? R.status[e.status] : void 0, kt = (e) => {
		let t = Ue?.(e);
		return typeof t == "string" && t ? t : void 0;
	}, At = {
		view: L,
		dates: j,
		timeZone: k,
		dayBounds: (e) => j.dayBounds(e, q),
		locale: O,
		hour12: Ze,
		weekStartsOn: y,
		now: pt,
		nowIndicator: Ie,
		labels: R,
		itemHelpId: ft,
		resources: _,
		resourceById: Y,
		step: Tt,
		bounds: q,
		hourHeight: je,
		slotLabelInterval: Ae,
		sharedTimeAxis: x,
		timelineHourWidth: Me,
		resourceMinWidth: Ne,
		editLayer: C,
		selectable: !w && !!T && (Le ?? !0),
		clickCreateDuration: Re,
		hasAvailability: g !== void 0,
		shadeOutsideAvailability: ze,
		monthMaxEvents: qe,
		agendaShowAvailability: Je,
		display: {
			time: D?.time ?? !0,
			description: D?.description ?? !0,
			status: D?.status ?? !0,
			badge: D?.badge ?? !0,
			blockLabels: D?.blockLabels ?? !0,
			availableBlocks: D?.availableBlocks ?? !0
		},
		scrollToMinute: J,
		scrollAlign: Pe,
		canEditEvent: (e) => !e.placeholder && !w && !!Be && C === "events" && (e.editable ?? e.status !== "cancelled"),
		canEditBlock: (e) => !e.placeholder && !w && !!He && C === "availability" && e.editable !== !1,
		eventColor: (e) => Dt(e) ?? "accent",
		blockColor: (e) => Dt(e) ?? ((e.kind ?? "available") === "available" ? "green" : "gray"),
		statusLabel: Ot,
		describeEvent: (e) => {
			let t = e.allDay ? `${M(e.start, O)}, ${R.allDay}` : `${M(e.start, O)}, ${o(e.start, e.end, Et)}`, n = Ot(e);
			return [
				e.title,
				t,
				n,
				e.badge,
				e.description
			].filter(Boolean).join(", ").concat(Z(e.resourceId));
		},
		describeBlock: (e) => [
			(e.kind ?? "available") === "available" ? R.available : R.unavailable,
			e.label,
			`${M(e.start, O)}, ${o(e.start, e.end, Et)}`
		].filter(Boolean).join(", ").concat(Z(e.resourceId)),
		renderEvent: Ke,
		hasEventClick: !!E,
		hasBlockClick: !!Ve,
		clickEvent: (e) => E?.(e),
		clickBlock: (e) => Ve?.(e),
		check: kt,
		commit: (e, t) => {
			let n = kt(e);
			if (n) return We?.(e, n), !1;
			if (e.target === "selection") T?.({
				start: e.start,
				end: e.end,
				allDay: e.allDay,
				resourceId: e.resourceId,
				source: t
			});
			else {
				let n = {
					...e,
					source: t
				};
				delete n.target, e.target === "event" ? Be?.(n) : He?.(n);
			}
			return !0;
		},
		openDay: (e) => {
			if (Ge) {
				Ge(e);
				return;
			}
			F(e), L !== "day" && L !== "timeline" && yt("day");
		}
	}, Q = [...new Set(v.map(I))].map((e) => ({
		value: e,
		label: R.views[e]
	})), jt = (e) => {
		let t = v.find((t) => t === e) ?? v.find((t) => I(t) === e);
		t && yt(t);
	}, $ = nt ?? X, Mt = JSON.stringify([
		k,
		B.map((e) => e.getTime()),
		q.min,
		q.max,
		Tt,
		_.map((e) => e.id)
	]), Nt;
	return Nt = L === "month" ? /* @__PURE__ */ f(se, {
		date: P,
		events: U,
		availability: W,
		label: $
	}, k) : L === "agenda" ? /* @__PURE__ */ f(oe, {
		days: B,
		events: U.filter((e) => !e.placeholder),
		availability: W.filter((e) => !e.placeholder),
		label: $
	}, k) : L === "timeline" ? /* @__PURE__ */ f(le, {
		day: B[0],
		events: U,
		availability: W,
		label: $
	}, Mt) : /* @__PURE__ */ f(ce, {
		days: B,
		events: U,
		availability: W,
		label: $
	}, Mt), /* @__PURE__ */ f(ae.Provider, {
		value: At,
		children: /* @__PURE__ */ p("div", {
			...it,
			ref: dt,
			"data-time-zone": k,
			"data-shared-axis": x && k && [
				"day",
				"threeDay",
				"workWeek",
				"week"
			].includes(L) ? !0 : void 0,
			role: "region",
			"aria-label": nt ?? X,
			"aria-busy": et || void 0,
			className: e("ui-cal relative flex h-full min-h-0 flex-col overflow-hidden", tt),
			children: [
				/* @__PURE__ */ f("span", {
					id: ft,
					className: "sr-only",
					children: R.itemHelp
				}),
				Qe && /* @__PURE__ */ p("div", {
					className: "ui-cal-noprint border-border flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2",
					children: [/* @__PURE__ */ p("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [
							/* @__PURE__ */ f(a, {
								size: "sm",
								onClick: () => F(pt),
								children: R.today
							}),
							/* @__PURE__ */ p("div", {
								className: "flex items-center",
								children: [/* @__PURE__ */ f(a, {
									variant: "icon",
									size: "sm",
									icon: pe,
									"aria-label": R.previous,
									onClick: () => F(lt(L, P, -1, z))
								}), /* @__PURE__ */ f(a, {
									variant: "icon",
									size: "sm",
									icon: me,
									"aria-label": R.next,
									onClick: () => F(lt(L, P, 1, z))
								})]
							}),
							/* @__PURE__ */ f("h2", {
								className: "text-text-primary truncate text-sm font-semibold",
								"aria-live": "polite",
								children: X
							})
						]
					}), /* @__PURE__ */ p("div", {
						className: "flex items-center gap-1.5",
						children: [$e, Q.length > 1 && (N === null || N >= Q.length * 80 + 420 ? /* @__PURE__ */ f(i, {
							"aria-label": R.view,
							options: Q,
							value: L,
							onValueChange: jt
						}) : /* @__PURE__ */ f(ee, {
							fixedWidth: !0,
							kind: "field",
							name: "",
							"aria-label": R.view,
							options: Q,
							value: L,
							onValueChange: jt
						}))]
					})]
				}),
				Nt,
				et && /* @__PURE__ */ p("div", {
					className: "ui-cal-loading",
					role: "status",
					children: [/* @__PURE__ */ f(he, { className: "text-accent h-6 w-6 animate-spin" }), /* @__PURE__ */ f("span", {
						className: "sr-only",
						children: R.loading
					})]
				})
			]
		})
	});
}
//#endregion
export { g as Calendar };
