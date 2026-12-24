import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t, warnOnce as n } from "../../lib/dev.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { InternalButton as i } from "./InternalButton.js";
import { InternalSelect as ee } from "./SelectListbox.js";
import { createCalendarDateMath as te, formatTimeRange as a, isTimeGridView as ne, parseTime as o, rangesOverlap as re, resourceIdsOf as ie } from "../../lib/calendar.js";
import { CalendarContext as ae } from "./calendar/context.js";
import { AgendaView as oe } from "./calendar/AgendaView.js";
import { MonthView as se } from "./calendar/MonthView.js";
import { TimeGrid as ce } from "./calendar/TimeGrid.js";
import { TimelineView as le } from "./calendar/TimelineView.js";
import { DEFAULT_CALENDAR_LABELS as s } from "./calendar/types.js";
import { RadioPill as ue } from "./RadioPill.js";
import { useEffect as c, useId as de, useLayoutEffect as fe, useMemo as l, useRef as pe, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { ChevronLeft as me, ChevronRight as he, Loader2 as ge } from "lucide-react";
//#region src/components/ui/Calendar.tsx
var _e = [
	"day",
	"threeDay",
	"week",
	"month",
	"agenda"
];
function p() {
	return /* @__PURE__ */ new Date();
}
function ve(e) {
	let [t, n] = u(p);
	return c(() => {
		if (e) return;
		let t = setInterval(() => n(p()), 3e4);
		return () => clearInterval(t);
	}, [e]), e ?? t;
}
function ye(e) {
	let [t, n] = u(null);
	return c(() => {
		let t = e.current;
		if (!t || typeof ResizeObserver > "u") return;
		let r = new ResizeObserver((e) => {
			n(e[0]?.contentRect.width ?? null);
		});
		return r.observe(t), () => r.disconnect();
	}, [e]), t;
}
function m(e, t, r) {
	try {
		return o(t);
	} catch {
		let i = `[Calendar] Invalid ${e} "${t}", expected HH:mm; using the default.`;
		return n(i, i), r;
	}
}
function h({ events: o = [], availability: h, resources: g = [], view: be, defaultView: xe = "week", onViewChange: Se, views: _ = _e, date: Ce, defaultDate: we, onDateChange: Te, onRangeChange: Ee, weekStartsOn: v = 1, workWeekDays: De, agendaDays: Oe = 7, slotMinTime: ke = "07:00", slotMaxTime: y = "20:00", slotDuration: Ae = 15, slotLabelInterval: je = 60, sharedTimeAxis: b = !1, hourHeight: Me = 48, timelineHourWidth: Ne = 96, resourceMinWidth: Pe = 120, scrollToTime: x, scrollAlign: Fe = "start", now: Ie, nowIndicator: Le = !0, editLayer: S = "events", readOnly: C = !1, selectable: Re, clickCreateDuration: ze = 30, shadeOutsideAvailability: Be = !0, onCreate: w, onEventClick: T, onEventChange: E, onAvailabilityClick: Ve, onAvailabilityChange: He, validate: Ue, onInvalidChange: We, onDateClick: Ge, renderEvent: Ke, monthMaxEvents: qe, agendaShowAvailability: Je = !0, display: D, narrowView: Ye = "day", narrowWidth: Xe = 640, locale: O = "en-GB", timeZone: k, hour12: Ze = !1, labels: A, toolbar: Qe = !0, toolbarActions: $e, loading: et = !1, className: tt, "aria-label": nt, ref: rt, ...it }) {
	t("Calendar", tt);
	let j = l(() => te(k), [k]), { addDays: at, formatLongDate: M, formatRangeTitle: ot, getVisibleDays: st, minutesOfDay: ct, shiftDate: lt } = j, ut = pe(null), dt = l(() => r(ut, rt), [rt]), ft = de(), pt = ve(Ie), N = ye(ut), [mt, ht] = u(xe), [gt, _t] = u(() => we ?? p()), vt = be ?? mt, P = Ce ?? gt, yt = (e) => {
		be === void 0 && ht(e), Se?.(e);
	}, F = (e) => {
		Ce === void 0 && _t(e), Te?.(e);
	}, bt = N !== null && N < Xe, I = (e) => bt && Ye && ne(e) && e !== "day" ? Ye : e, L = I(vt), R = l(() => ({
		...s,
		...A,
		views: {
			...s.views,
			...A?.views
		},
		status: {
			...s.status,
			...A?.status
		}
	}), [A]), z = l(() => ({
		weekStartsOn: v,
		workWeekDays: De,
		agendaDays: Oe
	}), [
		v,
		De,
		Oe
	]), xt = P.getTime(), B = l(() => st(L, new Date(xt), z), [
		L,
		xt,
		z,
		st
	]), St = B[0], Ct = at(B[B.length - 1], 1), V = St.getTime(), H = Ct.getTime(), wt = pe(Ee);
	fe(() => {
		wt.current = Ee;
	}), c(() => {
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
	let U = l(() => o.filter((e) => re(e.start.getTime(), Math.max(e.end.getTime(), e.start.getTime() + 1), V, H)), [
		o,
		V,
		H
	]), W = l(() => (h ?? []).filter((e) => re(e.start.getTime(), e.end.getTime(), V, H)), [
		h,
		V,
		H
	]), G = m("slotMinTime", ke, 0), K = m("slotMaxTime", y, 1440);
	if (K <= G) {
		let e = `[Calendar] slotMaxTime "${y}" must be after slotMinTime "${ke}"; showing the whole day.`;
		n(e, e);
	}
	let q = l(() => K > G ? {
		min: G,
		max: K
	} : {
		min: 0,
		max: 1440
	}, [G, K]), Tt = Math.max(1, Math.round(Ae)), J;
	if (x) J = m("scrollToTime", x, q.min);
	else {
		let e = W.filter((e) => (e.kind ?? "available") === "available").map((e) => k ? j.parts(e.start).hour * 60 + j.parts(e.start).minute : ct(e.start)).filter((e) => e >= q.min && e < q.max);
		e.length && (J = Math.min(...e));
	}
	let Y = l(() => new Map(g.map((e) => [e.id, e])), [g]), X = ot(L, P, {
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
		weekStartsOn: v,
		now: pt,
		nowIndicator: Le,
		labels: R,
		itemHelpId: ft,
		resources: g,
		resourceById: Y,
		step: Tt,
		bounds: q,
		hourHeight: Me,
		slotLabelInterval: je,
		sharedTimeAxis: b,
		timelineHourWidth: Ne,
		resourceMinWidth: Pe,
		editLayer: S,
		selectable: !C && !!w && (Re ?? !0),
		clickCreateDuration: ze,
		hasAvailability: h !== void 0,
		shadeOutsideAvailability: Be,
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
		scrollAlign: Fe,
		canEditEvent: (e) => !e.placeholder && !C && !!E && S === "events" && (e.editable ?? e.status !== "cancelled"),
		canEditBlock: (e) => !e.placeholder && !C && !!He && S === "availability" && e.editable !== !1,
		eventColor: (e) => Dt(e) ?? "accent",
		blockColor: (e) => Dt(e) ?? ((e.kind ?? "available") === "available" ? "green" : "gray"),
		statusLabel: Ot,
		describeEvent: (e) => {
			let t = e.allDay ? `${M(e.start, O)}, ${R.allDay}` : `${M(e.start, O)}, ${a(e.start, e.end, Et)}`, n = Ot(e);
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
			`${M(e.start, O)}, ${a(e.start, e.end, Et)}`
		].filter(Boolean).join(", ").concat(Z(e.resourceId)),
		renderEvent: Ke,
		hasEventClick: !!T,
		hasBlockClick: !!Ve,
		clickEvent: (e) => T?.(e),
		clickBlock: (e) => Ve?.(e),
		check: kt,
		commit: (e, t) => {
			let n = kt(e);
			if (n) return We?.(e, n), !1;
			if (e.target === "selection") w?.({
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
				delete n.target, e.target === "event" ? E?.(n) : He?.(n);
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
	}, Q = [...new Set(_.map(I))].map((e) => ({
		value: e,
		label: R.views[e]
	})), jt = (e) => {
		let t = _.find((t) => t === e) ?? _.find((t) => I(t) === e);
		t && yt(t);
	}, $ = nt ?? X, Mt = JSON.stringify([
		k,
		B.map((e) => e.getTime()),
		q.min,
		q.max,
		Tt,
		g.map((e) => e.id)
	]), Nt;
	return Nt = L === "month" ? /* @__PURE__ */ d(se, {
		date: P,
		events: U,
		availability: W,
		label: $
	}, k) : L === "agenda" ? /* @__PURE__ */ d(oe, {
		days: B,
		events: U.filter((e) => !e.placeholder),
		availability: W.filter((e) => !e.placeholder),
		label: $
	}, k) : L === "timeline" ? /* @__PURE__ */ d(le, {
		day: B[0],
		events: U,
		availability: W,
		label: $
	}, Mt) : /* @__PURE__ */ d(ce, {
		days: B,
		events: U,
		availability: W,
		label: $
	}, Mt), /* @__PURE__ */ d(ae.Provider, {
		value: At,
		children: /* @__PURE__ */ f("div", {
			...it,
			ref: dt,
			"data-time-zone": k,
			"data-shared-axis": b && k && [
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
				/* @__PURE__ */ d("span", {
					id: ft,
					className: "sr-only",
					children: R.itemHelp
				}),
				Qe && /* @__PURE__ */ f("div", {
					className: "ui-cal-noprint border-border flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2",
					children: [/* @__PURE__ */ f("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [
							/* @__PURE__ */ d(i, {
								size: "sm",
								onClick: () => F(pt),
								children: R.today
							}),
							/* @__PURE__ */ f("div", {
								className: "flex items-center",
								children: [/* @__PURE__ */ d(i, {
									variant: "icon",
									size: "sm",
									icon: me,
									"aria-label": R.previous,
									onClick: () => F(lt(L, P, -1, z))
								}), /* @__PURE__ */ d(i, {
									variant: "icon",
									size: "sm",
									icon: he,
									"aria-label": R.next,
									onClick: () => F(lt(L, P, 1, z))
								})]
							}),
							/* @__PURE__ */ d("h2", {
								className: "text-text-primary truncate text-sm font-semibold",
								"aria-live": "polite",
								children: X
							})
						]
					}), /* @__PURE__ */ f("div", {
						className: "flex items-center gap-1.5",
						children: [$e, Q.length > 1 && (N === null || N >= Q.length * 80 + 420 ? /* @__PURE__ */ d(ue, {
							"aria-label": R.view,
							options: Q,
							value: L,
							onValueChange: jt
						}) : /* @__PURE__ */ d(ee, {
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
				et && /* @__PURE__ */ f("div", {
					className: "ui-cal-loading",
					role: "status",
					children: [/* @__PURE__ */ d(ge, { className: "text-accent h-6 w-6 animate-spin" }), /* @__PURE__ */ d("span", {
						className: "sr-only",
						children: R.loading
					})]
				})
			]
		})
	});
}
//#endregion
export { h as Calendar };
