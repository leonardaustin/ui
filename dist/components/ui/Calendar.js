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
function h({ events: o = [], availability: h, resources: g = [], view: be, defaultView: xe = "week", onViewChange: Se, views: _ = _e, date: Ce, defaultDate: we, onDateChange: Te, onRangeChange: Ee, weekStartsOn: v = 1, workWeekDays: De, agendaDays: Oe = 7, slotMinTime: ke = "07:00", slotMaxTime: y = "20:00", slotDuration: Ae = 15, slotLabelInterval: je = 60, sharedTimeAxis: b = !1, hourHeight: Me = 48, timelineHourWidth: Ne = 96, resourceMinWidth: Pe = 120, scrollToTime: x, scrollAlign: Fe = "start", now: Ie, nowIndicator: Le = !0, editLayer: S = "events", readOnly: C = !1, selectable: Re, clickCreateDuration: ze = 30, shadeOutsideAvailability: Be = !0, onCreate: w, onEventClick: T, onEventChange: Ve, onAvailabilityClick: He, onAvailabilityChange: Ue, validate: We, onInvalidChange: Ge, onDateClick: Ke, renderEvent: qe, monthMaxEvents: Je, agendaShowAvailability: Ye = !0, display: E, narrowView: D = "day", narrowWidth: Xe = 640, locale: O = "en-GB", timeZone: k, hour12: Ze = !1, labels: A, toolbar: Qe = !0, toolbarActions: $e, loading: et = !1, className: tt, "aria-label": nt, ref: rt, ...it }) {
	t("Calendar", tt);
	let j = l(() => te(k), [k]), { addDays: at, formatLongDate: M, formatRangeTitle: ot, getVisibleDays: st, minutesOfDay: ct, shiftDate: lt } = j, ut = pe(null), dt = l(() => r(ut, rt), [rt]), ft = de(), pt = ve(Ie), N = ye(ut), [mt, ht] = u(xe), [gt, _t] = u(() => we ?? p()), P = be ?? mt, F = Ce ?? gt, I = (e) => {
		be === void 0 && ht(e), Se?.(e);
	}, L = (e) => {
		Ce === void 0 && _t(e), Te?.(e);
	}, R = N !== null && N < Xe && D !== !1 && ne(P) && P !== "day" && D ? D : P, z = l(() => ({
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
	}), [A]), B = l(() => ({
		weekStartsOn: v,
		workWeekDays: De,
		agendaDays: Oe
	}), [
		v,
		De,
		Oe
	]), vt = F.getTime(), V = l(() => st(R, new Date(vt), B), [
		R,
		vt,
		B,
		st
	]), yt = V[0], bt = at(V[V.length - 1], 1), H = yt.getTime(), U = bt.getTime(), xt = pe(Ee);
	fe(() => {
		xt.current = Ee;
	}), c(() => {
		xt.current?.({
			start: new Date(H),
			end: new Date(U),
			view: R
		});
	}, [
		H,
		U,
		R
	]);
	let W = l(() => o.filter((e) => re(e.start.getTime(), Math.max(e.end.getTime(), e.start.getTime() + 1), H, U)), [
		o,
		H,
		U
	]), G = l(() => (h ?? []).filter((e) => re(e.start.getTime(), e.end.getTime(), H, U)), [
		h,
		H,
		U
	]), K = m("slotMinTime", ke, 0), q = m("slotMaxTime", y, 1440);
	if (q <= K) {
		let e = `[Calendar] slotMaxTime "${y}" must be after slotMinTime "${ke}"; showing the whole day.`;
		n(e, e);
	}
	let J = l(() => q > K ? {
		min: K,
		max: q
	} : {
		min: 0,
		max: 1440
	}, [K, q]), St = Math.max(1, Math.round(Ae)), Y;
	if (x) Y = m("scrollToTime", x, J.min);
	else {
		let e = G.filter((e) => (e.kind ?? "available") === "available").map((e) => k ? j.parts(e.start).hour * 60 + j.parts(e.start).minute : ct(e.start)).filter((e) => e >= J.min && e < J.max);
		e.length && (Y = Math.min(...e));
	}
	let X = l(() => new Map(g.map((e) => [e.id, e])), [g]), Z = ot(R, F, {
		...B,
		locale: O
	}), Ct = {
		locale: O,
		hour12: Ze,
		timeZone: k
	}, wt = (e) => {
		let t = X.get(ie(e.resourceId)[0] ?? "");
		return e.tone ?? t?.tone;
	}, Tt = (e) => {
		let t = ie(e).map((e) => X.get(e)?.title).filter(Boolean);
		return t.length ? `, ${t.join(", ")}` : "";
	}, Et = (e) => e.status && e.status !== "confirmed" ? z.status[e.status] : void 0, Q = (e) => {
		let t = We?.(e);
		return typeof t == "string" && t ? t : void 0;
	}, Dt = {
		view: R,
		dates: j,
		timeZone: k,
		dayBounds: (e) => j.dayBounds(e, J),
		locale: O,
		hour12: Ze,
		weekStartsOn: v,
		now: pt,
		nowIndicator: Le,
		labels: z,
		itemHelpId: ft,
		resources: g,
		resourceById: X,
		step: St,
		bounds: J,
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
		monthMaxEvents: Je,
		agendaShowAvailability: Ye,
		display: {
			time: E?.time ?? !0,
			description: E?.description ?? !0,
			status: E?.status ?? !0,
			badge: E?.badge ?? !0,
			blockLabels: E?.blockLabels ?? !0,
			availableBlocks: E?.availableBlocks ?? !0
		},
		scrollToMinute: Y,
		scrollAlign: Fe,
		canEditEvent: (e) => !e.placeholder && !C && !!Ve && S === "events" && (e.editable ?? e.status !== "cancelled"),
		canEditBlock: (e) => !e.placeholder && !C && !!Ue && S === "availability" && e.editable !== !1,
		eventColor: (e) => wt(e) ?? "accent",
		blockColor: (e) => wt(e) ?? ((e.kind ?? "available") === "available" ? "green" : "gray"),
		statusLabel: Et,
		describeEvent: (e) => {
			let t = e.allDay ? `${M(e.start, O)}, ${z.allDay}` : `${M(e.start, O)}, ${a(e.start, e.end, Ct)}`, n = Et(e);
			return [
				e.title,
				t,
				n,
				e.badge,
				e.description
			].filter(Boolean).join(", ").concat(Tt(e.resourceId));
		},
		describeBlock: (e) => [
			(e.kind ?? "available") === "available" ? z.available : z.unavailable,
			e.label,
			`${M(e.start, O)}, ${a(e.start, e.end, Ct)}`
		].filter(Boolean).join(", ").concat(Tt(e.resourceId)),
		renderEvent: qe,
		hasEventClick: !!T,
		hasBlockClick: !!He,
		clickEvent: (e) => T?.(e),
		clickBlock: (e) => He?.(e),
		check: Q,
		commit: (e, t) => {
			let n = Q(e);
			if (n) return Ge?.(e, n), !1;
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
				delete n.target, e.target === "event" ? Ve?.(n) : Ue?.(n);
			}
			return !0;
		},
		openDay: (e) => {
			if (Ke) {
				Ke(e);
				return;
			}
			L(e), R !== "day" && R !== "timeline" && I("day");
		}
	}, Ot = _.map((e) => ({
		value: e,
		label: z.views[e]
	})), $ = nt ?? Z, kt = JSON.stringify([
		k,
		V.map((e) => e.getTime()),
		J.min,
		J.max,
		St,
		g.map((e) => e.id)
	]), At;
	return At = R === "month" ? /* @__PURE__ */ d(se, {
		date: F,
		events: W,
		availability: G,
		label: $
	}, k) : R === "agenda" ? /* @__PURE__ */ d(oe, {
		days: V,
		events: W.filter((e) => !e.placeholder),
		availability: G.filter((e) => !e.placeholder),
		label: $
	}, k) : R === "timeline" ? /* @__PURE__ */ d(le, {
		day: V[0],
		events: W,
		availability: G,
		label: $
	}, kt) : /* @__PURE__ */ d(ce, {
		days: V,
		events: W,
		availability: G,
		label: $
	}, kt), /* @__PURE__ */ d(ae.Provider, {
		value: Dt,
		children: /* @__PURE__ */ f("div", {
			...it,
			ref: dt,
			"data-time-zone": k,
			"data-shared-axis": b && k && [
				"day",
				"threeDay",
				"workWeek",
				"week"
			].includes(R) ? !0 : void 0,
			role: "region",
			"aria-label": nt ?? Z,
			"aria-busy": et || void 0,
			className: e("ui-cal relative flex h-full min-h-0 flex-col overflow-hidden", tt),
			children: [
				/* @__PURE__ */ d("span", {
					id: ft,
					className: "sr-only",
					children: z.itemHelp
				}),
				Qe && /* @__PURE__ */ f("div", {
					className: "ui-cal-noprint border-border flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2",
					children: [/* @__PURE__ */ f("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [
							/* @__PURE__ */ d(i, {
								size: "sm",
								onClick: () => L(pt),
								children: z.today
							}),
							/* @__PURE__ */ f("div", {
								className: "flex items-center",
								children: [/* @__PURE__ */ d(i, {
									variant: "icon",
									size: "sm",
									icon: me,
									"aria-label": z.previous,
									onClick: () => L(lt(R, F, -1, B))
								}), /* @__PURE__ */ d(i, {
									variant: "icon",
									size: "sm",
									icon: he,
									"aria-label": z.next,
									onClick: () => L(lt(R, F, 1, B))
								})]
							}),
							/* @__PURE__ */ d("h2", {
								className: "text-text-primary truncate text-sm font-semibold",
								"aria-live": "polite",
								children: Z
							})
						]
					}), /* @__PURE__ */ f("div", {
						className: "flex items-center gap-1.5",
						children: [$e, _.length > 1 && (N === null || N >= _.length * 80 + 420 ? /* @__PURE__ */ d(ue, {
							"aria-label": z.view,
							options: Ot,
							value: P,
							onValueChange: I
						}) : /* @__PURE__ */ d(ee, {
							fixedWidth: !0,
							kind: "field",
							name: "",
							"aria-label": z.view,
							options: Ot,
							value: P,
							onValueChange: (e) => I(e)
						}))]
					})]
				}),
				At,
				et && /* @__PURE__ */ f("div", {
					className: "ui-cal-loading",
					role: "status",
					children: [/* @__PURE__ */ d(ge, { className: "text-accent h-6 w-6 animate-spin" }), /* @__PURE__ */ d("span", {
						className: "sr-only",
						children: z.loading
					})]
				})
			]
		})
	});
}
//#endregion
export { h as Calendar };
