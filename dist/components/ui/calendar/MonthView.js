import { cn as e } from "../../../lib/cn.js";
import { usePortalContainer as t } from "../../../hooks/usePortalContainer.js";
import { useFixedPopupAt as n } from "../../../hooks/useAnchoredPopup.js";
import { useDismiss as r } from "../../../hooks/useDismiss.js";
import { formatTime as i, formatTimeRange as a, replaceResource as o } from "../../../lib/calendar.js";
import { calendarPaint as s, useCalendarContext as c } from "./context.js";
import { useCallback as l, useEffect as u, useLayoutEffect as ee, useMemo as d, useRef as f, useState as p } from "react";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
import { X as te } from "lucide-react";
import { createPortal as ne } from "react-dom";
//#region src/components/ui/calendar/MonthView.tsx
var g = 96, re = 224;
function _(e) {
	return `${e.type}:${e.value.id}`;
}
function v({ date: v, events: y, availability: b, label: ie }) {
	let x = c(), { addDays: S, daySegment: C, differenceInDays: ae, eventsOnDay: w, formatLongDate: T, fromDateKey: E, getFormatter: oe, getMonthWeeks: D, isAllDayLike: se, isSameDay: ce, shiftRangeDays: le, toDateKey: O } = x.dates, k = d(() => D(v, x.weekStartsOn), [
		v,
		x.weekStartsOn,
		D
	]), A = f(null), j = f(null), [M, N] = p(null), [P, F] = p(null), ue = t(), I = f(null), [de, L] = p(null), [R, z] = p(null), B = f(null), V = f(x);
	ee(() => {
		V.current = x;
	}), u(() => {
		let e = B;
		return () => {
			e.current?.cleanup(), e.current = null;
		};
	}, []);
	let H = f(!1), [U, fe] = p(null);
	u(() => {
		let e = A.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver((e) => {
			fe(e[0]?.contentRect.height ?? null);
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let W = l(() => F(null), []);
	r(P !== null, W, [j]), n(P !== null, I, j, (e, t, n) => {
		let r = Math.max(e.width, re);
		return {
			top: Math.max(n + 8, e.top),
			left: Math.max(8, Math.min(e.left, t - r - 8)),
			width: r
		};
	}), u(() => {
		P && j.current?.querySelector("[data-cal-close]")?.focus();
	}, [P]);
	let G = x.editLayer === "availability", K = x.dates.parts(v).month, q = d(() => k.flat(), [k]), J = O(x.now), pe = q.find((e) => O(e) === J && x.dates.parts(e).month === K) ?? q.find((e) => x.dates.parts(e).month === K && x.dates.parts(e).day === x.dates.parts(v).day) ?? q.find((e) => x.dates.parts(e).month === K) ?? q[0], me = M && q.some((e) => O(e) === M) ? M : O(pe), he = d(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of q) {
			let n = w(y, t).map((e) => ({
				type: "event",
				value: e
			})), r = b.filter((e) => C(e.start, e.end, t)).sort((e, t) => e.start.getTime() - t.start.getTime()), i = r.some((e) => (e.kind ?? "available") === "available"), a = G ? r.map((e) => ({
				type: "availability",
				value: e
			})) : n;
			e.set(O(t), {
				items: a,
				hasAvailable: i
			});
		}
		return e;
	}, [
		q,
		y,
		b,
		G,
		w,
		C,
		O
	]), ge = oe(x.locale, { weekday: "short" }), _e = x.monthMaxEvents ?? (U ? Math.max(1, Math.floor((Math.max(U / k.length, g) - 28) / 20)) : 3);
	function Y(e) {
		let t = O(e);
		N(t), requestAnimationFrame(() => {
			A.current?.querySelector(`[data-cal-date="${t}"]`)?.focus();
		});
	}
	function ve(e, t) {
		if (e.target !== e.currentTarget) return;
		let n = {
			ArrowLeft: -1,
			ArrowRight: 1,
			ArrowUp: -7,
			ArrowDown: 7
		};
		if (e.key in n) {
			e.preventDefault();
			let r = S(t, n[e.key]);
			q.some((e) => ce(e, r)) && Y(r);
		} else if (e.key === "Home" || e.key === "End") {
			e.preventDefault();
			let n = (x.dates.weekday(t) - x.weekStartsOn + 7) % 7;
			Y(S(t, e.key === "Home" ? -n : 6 - n));
		} else (e.key === "Enter" || e.key === " ") && (e.preventDefault(), x.openDay(t));
	}
	function X(e) {
		return e.type === "event" ? x.canEditEvent(e.value) : x.canEditBlock(e.value);
	}
	function Z(e, t) {
		let n = {
			action: "move",
			...le(e.value, t),
			resourceIds: o(e.value.resourceId, void 0, void 0)
		};
		return e.type === "event" ? {
			target: "event",
			event: e.value,
			...n
		} : {
			target: "availability",
			availability: e.value,
			...n
		};
	}
	function Q(e) {
		e.type === "event" ? x.clickEvent(e.value) : x.clickBlock(e.value);
	}
	function ye(e, t, n) {
		if (e.button !== 0 || B.current || (e.stopPropagation(), e.pointerType === "touch" || !X(t))) return;
		let r = (e) => {
			let t = B.current;
			if (!t || e.pointerId !== t.pointerId) return;
			if (!t.started) {
				if (Math.hypot(e.clientX - t.startX, e.clientY - t.startY) < 4) return;
				t.started = !0, z(_(t.item));
			}
			let n = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-cal-date]"), r = n && A.current?.contains(n) ? n.dataset.calDate ?? null : null;
			t.overKey = r ?? void 0, L(r);
		}, i = (e) => {
			let t = B.current;
			if (!t || (B.current = null, t.cleanup(), L(null), z(null), t.started && (H.current = !0, setTimeout(() => {
				H.current = !1;
			}, 0)), !e || !t.started || !t.overKey || t.overKey === t.originKey)) return;
			let n = ae(E(t.overKey), E(t.originKey));
			V.current.commit(Z(t.item, n), "pointer");
		}, a = (e) => {
			e.pointerId === B.current?.pointerId && i(!0);
		}, o = (e) => {
			e.pointerId === B.current?.pointerId && i(!1);
		}, s = (e) => {
			e.key === "Escape" && i(!1);
		};
		window.addEventListener("pointermove", r), window.addEventListener("pointerup", a), window.addEventListener("pointercancel", o), window.addEventListener("keydown", s), B.current = {
			item: t,
			originKey: n,
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			started: !1,
			cleanup: () => {
				window.removeEventListener("pointermove", r), window.removeEventListener("pointerup", a), window.removeEventListener("pointercancel", o), window.removeEventListener("keydown", s);
			}
		};
	}
	function be(e) {
		H.current || Q(e);
	}
	function xe(e, t) {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault(), e.stopPropagation(), Q(t);
			return;
		}
		if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			if (e.preventDefault(), e.stopPropagation(), !X(t)) return;
			x.commit(Z(t, e.key === "ArrowLeft" ? -1 : 1), "keyboard");
		}
	}
	function Se(e, t) {
		e.target !== e.currentTarget || !x.selectable || x.commit({
			target: "selection",
			action: "create",
			start: t,
			end: S(t, 1),
			allDay: !0
		}, "pointer");
	}
	let $ = (e, t) => {
		let n = _(e), r = e.value.placeholder ? {
			"aria-hidden": !0,
			"data-placeholder": !0
		} : {
			role: "button",
			tabIndex: 0,
			onPointerDown: (n) => ye(n, e, t),
			onClick: () => be(e),
			onKeyDown: (t) => xe(t, e)
		};
		if (e.type === "availability") {
			let t = e.value;
			return /* @__PURE__ */ h("div", {
				...s("ui-cal-chip", x.blockColor(t)),
				"data-all-day": !0,
				"data-dragging": R === n || void 0,
				"aria-label": t.placeholder ? void 0 : x.describeBlock(t),
				...r,
				children: [x.display.time && /* @__PURE__ */ m("span", {
					className: "ui-cal-meta font-mono shrink-0",
					children: a(t.start, t.end, x)
				}), x.display.blockLabels && /* @__PURE__ */ m("span", {
					className: "ui-cal-title",
					children: t.label ?? ((t.kind ?? "available") === "available" ? x.labels.available : x.labels.unavailable)
				})]
			}, n);
		}
		let o = e.value, c = se(o), l = x.statusLabel(o);
		return /* @__PURE__ */ h("div", {
			...s("ui-cal-chip", x.eventColor(o)),
			"data-all-day": c || void 0,
			"data-status": o.status ?? "confirmed",
			"data-dragging": R === n || void 0,
			"aria-label": o.placeholder ? void 0 : x.describeEvent(o),
			title: l ? `${o.title} (${l})` : o.title,
			...r,
			children: [
				!c && /* @__PURE__ */ m("span", {
					className: "ui-cal-dot",
					"aria-hidden": "true"
				}),
				!c && x.display.time && /* @__PURE__ */ m("span", {
					className: "ui-cal-meta font-mono shrink-0",
					children: i(o.start, x)
				}),
				/* @__PURE__ */ m("span", {
					className: "ui-cal-title font-medium",
					children: o.title
				})
			]
		}, n);
	};
	return /* @__PURE__ */ h("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [/* @__PURE__ */ m("div", {
			className: "border-border grid grid-cols-7 border-b",
			"aria-hidden": "true",
			children: k[0].map((e) => /* @__PURE__ */ m("div", {
				className: "text-text-tertiary py-1.5 text-center text-2xs font-medium uppercase",
				children: ge.format(e)
			}, x.dates.weekday(e)))
		}), /* @__PURE__ */ m("div", {
			ref: A,
			role: "grid",
			"aria-label": ie,
			"data-cal-drag": R ? "move" : void 0,
			className: "ui-cal-scroll flex min-h-0 flex-1 flex-col overflow-y-auto",
			children: k.map((t) => /* @__PURE__ */ m("div", {
				role: "row",
				className: "grid min-h-24 flex-1 grid-cols-7",
				children: t.map((t) => {
					let n = O(t), r = he.get(n), i = r?.items ?? [], a = Math.max(1, _e), o = i.length > a, s = o ? i.slice(0, a - 1) : i, c = n === J, l = x.dates.parts(t).month !== K, u = x.hasAvailability && x.shadeOutsideAvailability && !r?.hasAvailable;
					return /* @__PURE__ */ h("div", {
						role: "gridcell",
						tabIndex: n === me ? 0 : -1,
						"data-cal-date": n,
						"data-outside-month": l || void 0,
						"data-unavailable": u || void 0,
						"data-drop-target": de === n || void 0,
						"aria-label": `${T(t, x.locale)}${i.length ? `, ${x.labels.eventCount(i.length)}` : ""}`,
						"aria-current": c ? "date" : void 0,
						className: "ui-cal-month-cell flex flex-col gap-0.5 p-1",
						onFocus: (e) => {
							e.target === e.currentTarget && N(n);
						},
						onKeyDown: (e) => ve(e, t),
						onClick: (e) => Se(e, t),
						children: [
							/* @__PURE__ */ m("button", {
								type: "button",
								tabIndex: -1,
								onClick: () => x.openDay(t),
								"aria-label": T(t, x.locale),
								className: e("flex h-5 min-w-5 cursor-pointer items-center justify-center self-start rounded-full px-1 text-2xs font-semibold transition-colors duration-[100ms]", c ? "bg-accent text-text-on-accent" : l ? "text-text-tertiary hover:bg-bg-hover" : "text-text-primary hover:bg-bg-hover"),
								children: x.dates.parts(t).day
							}),
							s.map((e) => $(e, n)),
							o && /* @__PURE__ */ m("button", {
								type: "button",
								className: "text-text-secondary hover:bg-bg-hover hover:text-text-primary cursor-pointer self-start rounded-md px-1 text-2xs font-medium transition-colors duration-[100ms]",
								"aria-haspopup": "dialog",
								"aria-expanded": P === n,
								onClick: (e) => {
									I.current = e.currentTarget.closest("[data-cal-date]"), F(n);
								},
								children: x.labels.more(i.length - s.length)
							}),
							P === n && ne(/* @__PURE__ */ m("div", {
								ref: j,
								role: "dialog",
								"aria-label": T(t, x.locale),
								className: "ui-cal ui-cal-popover ui-glass ui-glass-popover flex flex-col gap-0.5",
								children: /* @__PURE__ */ h("div", {
									className: "ui-cal-popover-scroll",
									children: [/* @__PURE__ */ h("div", {
										className: "mb-1 flex items-center justify-between gap-2 pl-1",
										children: [/* @__PURE__ */ m("button", {
											type: "button",
											className: "text-text-primary cursor-pointer text-xs font-semibold hover:underline",
											onClick: () => x.openDay(t),
											children: T(t, x.locale)
										}), /* @__PURE__ */ m("button", {
											type: "button",
											"aria-label": x.labels.close,
											className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors duration-[100ms]",
											onClick: W,
											"data-cal-close": !0,
											children: /* @__PURE__ */ m(te, { className: "h-3.5 w-3.5" })
										})]
									}), i.map((e) => $(e, n))]
								})
							}), ue ?? document.body)
						]
					}, n);
				})
			}, O(t[0])))
		})]
	});
}
//#endregion
export { v as MonthView };
