import { cn as e } from "../../../lib/cn.js";
import { formatHourLabel as t, formatTime as n, formatTimeOfDay as r, layoutOverlaps as i, matchesResource as a, packLanes as o, selectCalendarTimeAxis as s, subtractIntervals as c } from "../../../lib/calendar.js";
import { calendarPaint as l, useCalendarContext as u } from "./context.js";
import { BlockBox as d, EventBox as f, Ghost as p } from "./items.js";
import { useGridInteraction as ee } from "./useGridInteraction.js";
import { useEffect as te, useId as ne, useLayoutEffect as re, useMemo as m, useRef as h, useState as ie } from "react";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
//#region src/components/ui/calendar/TimeGrid.tsx
var v = 22, ae = 3, y = 18, oe = 36;
function b(e) {
	let t = e.querySelector(".ui-cal-head")?.offsetHeight ?? 0;
	return (e.clientHeight - t) / 2;
}
function x(e, t, n, r, i) {
	let a = i(e.start, e.end, t);
	return a ? a.endMinute <= n && a.startMinute < n ? "before" : a.startMinute >= r ? "after" : {
		item: e,
		start: Math.max(a.startMinute, n),
		end: Math.min(a.endMinute, r),
		continuesBefore: a.continuesBefore || a.startMinute < n,
		continuesAfter: a.continuesAfter || a.endMinute > r
	} : null;
}
function S({ days: l, events: S, availability: C, label: le }) {
	let w = u(), { daySegment: T, formatLongDate: ue, getFormatter: de, isAllDayLike: E, isSameDay: D, minutesOfDay: fe, toDateKey: O } = w.dates, { bounds: k, resources: A, hourHeight: pe } = w, j = pe / 60, M = h(null), me = ne(), [N, he] = ie(!1), P = m(() => l.flatMap((e) => A.length ? A.map((t) => ({
		key: `${O(e)}|${t.id}`,
		day: e,
		bounds: w.dates.dayBounds(e, w.bounds),
		resourceId: t.id
	})) : [{
		key: O(e),
		day: e,
		bounds: w.dates.dayBounds(e, w.bounds)
	}]), [
		l,
		A,
		O,
		w.dates,
		w.bounds
	]), ge = m(() => new Map(S.map((e) => [e.id, e])), [S]), _e = m(() => new Map(C.map((e) => [e.id, e])), [C]), ve = P.findIndex((e) => D(e.day, w.now)), F = ee({
		axis: "y",
		columns: P,
		pxPerMinute: j,
		scrollRef: M,
		events: ge,
		blocks: _e,
		initialColumn: Math.max(0, ve)
	}), { drag: I, cursor: L } = F, R = w.editLayer === "availability", ye = m(() => {
		let e = S.filter((e) => !E(e)), t = y / j;
		return P.map((n) => {
			let r = n.bounds ?? w.bounds, o = 0, s = 0, l = [];
			for (let t of e) {
				if (!a(t.resourceId, n.resourceId, { emptyMatchesAll: !1 })) continue;
				let e = x(t, n.day, r.min, r.max, T);
				e === "before" ? o++ : e === "after" ? s++ : e && l.push(e);
			}
			let u = i(l.map((e) => ({
				id: e.item.id,
				start: e.start,
				end: e.end
			})), t), d = [];
			for (let e of C) {
				if (!a(e.resourceId, n.resourceId, { emptyMatchesAll: !0 })) continue;
				let t = x(e, n.day, r.min, r.max, T);
				t && typeof t == "object" && d.push(t);
			}
			let f = R ? i(d.map((e) => ({
				id: e.item.id,
				start: e.start,
				end: e.end
			})), t) : null, p = [];
			return w.hasAvailability && w.shadeOutsideAvailability && (p = c(r.min, r.max, d.map((e) => [e.start, e.end]))), {
				placed: l,
				layout: u,
				blocks: d,
				blockLayout: f,
				outside: p,
				earlier: o,
				later: s
			};
		});
	}, [
		P,
		S,
		C,
		j,
		R,
		w.hasAvailability,
		w.shadeOutsideAvailability,
		w.bounds,
		T,
		E
	]), z = m(() => {
		let e = [];
		for (let t of S) {
			if (!E(t)) continue;
			let n = -1;
			P.forEach((r, i) => {
				let o = T(t.start, t.end, r.day) !== null && a(t.resourceId, r.resourceId, { emptyMatchesAll: !1 });
				o && n === -1 && (n = i);
				let s = i === P.length - 1;
				if (n !== -1 && (!o || s)) {
					let r = o && s ? i + 1 : i;
					e.push({
						id: `${t.id}#${n}`,
						event: t,
						start: n,
						end: r
					}), n = -1;
				}
			});
		}
		let { lanes: t, count: n } = o(e);
		return {
			runs: e,
			lanes: t,
			count: n
		};
	}, [
		S,
		P,
		T,
		E
	]), B = N ? z.count : Math.min(z.count, ae), be = z.runs.filter((e) => (z.lanes.get(e.id) ?? 0) >= B).length, V = h(j), xe = h(null);
	te(() => {
		let e = M.current;
		if (!e) return;
		let t = () => {
			xe.current = (e.scrollTop + b(e)) / V.current;
		};
		return e.addEventListener("scroll", t, { passive: !0 }), () => e.removeEventListener("scroll", t);
	}, []), re(() => {
		let e = M.current;
		if (!e || V.current === j) return;
		V.current = j;
		let t = xe.current;
		t !== null && (e.scrollTop = Math.max(0, t * j - b(e)));
	}, [j]);
	let H = h(null), U = w.scrollToMinute, { dates: W, timeZone: Se, now: Ce } = w, we = w.scrollAlign;
	te(() => {
		let e = M.current;
		if (!e || H.current === w.view) return;
		H.current = w.view;
		let t = l.find((e) => D(e, Ce)) ?? l[0], n = Se ? W.minutesOfDay(W.wallDateAtMinutes(t, U ?? 480)) : U ?? 480, r = W.dayBounds(t, k), i = e.querySelector(".ui-cal-head"), a = () => {
			let t = we === "center" ? b(e) : 8;
			e.scrollTop = Math.max(0, (n - r.min) * j - t);
		};
		if (a(), typeof ResizeObserver > "u") return;
		let o = new ResizeObserver(a);
		o.observe(e), i && o.observe(i);
		let s = !1, c = () => {
			s = !0, o.disconnect();
		}, u = [
			"wheel",
			"pointerdown",
			"touchstart",
			"keydown"
		];
		for (let t of u) e.addEventListener(t, c, {
			once: !0,
			passive: !0
		});
		return () => {
			o.disconnect();
			for (let t of u) e.removeEventListener(t, c);
			s || (H.current = null);
		};
	}, [
		w.view,
		U,
		we,
		k,
		j,
		l,
		D,
		W,
		Se,
		Ce
	]);
	let G = l.length > 1, K = A.length > 0, q = !!w.timeZone && w.sharedTimeAxis, J = m(() => s(P.map((e) => ({
		day: e.day,
		bounds: e.bounds ?? w.bounds
	})), w.slotLabelInterval, {
		timeZone: w.timeZone,
		locale: w.locale,
		hour12: w.hour12
	}, w.bounds, q), [
		P,
		w.slotLabelInterval,
		w.timeZone,
		w.locale,
		w.hour12,
		w.bounds,
		q
	]), Y = J.reference, Te = J.axes.map((e) => !!w.timeZone && (!q || !e.matchesReference)), X = Y ? de(w.locale, { timeZoneName: "short" }).formatToParts(w.dates.dateAtMinutes(Y.day, Y.bounds.min)).find((e) => e.type === "timeZoneName")?.value : void 0, Ee = Te.some(Boolean) ? Math.max(K ? w.resourceMinWidth : 0, 180) : K ? w.resourceMinWidth : 44, De = Math.max(...P.map((e) => (e.bounds?.max ?? k.max) - (e.bounds?.min ?? k.min))) * j, Oe = {
		"--cal-hour": `${pe}px`,
		"--cal-offset": `${-(k.min % 60 * j)}px`,
		height: De
	}, ke = Y?.bounds ?? k, Z = [], Ae = Math.max(5, w.slotLabelInterval);
	for (let e = Math.ceil(ke.min / Ae) * Ae; e < ke.max; e += Ae) e > ke.min && Z.push(e);
	let je = de(w.locale, { weekday: "short" }), Q = fe(w.now), Me = w.nowIndicator, $ = I?.draft, Ne = $ && ($.target === "selection" ? $.resourceId : $.resourceIds), Pe = "";
	if (L) {
		let e = P[L.column];
		if (e) {
			let t = e.resourceId ? w.resourceById.get(e.resourceId) : void 0;
			Pe = `${ue(e.day, w.locale)}, ${w.timeZone ? n(w.dates.dateAtMinutes(e.day, L.start), w) : r(L.start)} to ${w.timeZone ? n(w.dates.dateAtMinutes(e.day, L.end), w) : r(L.end)}${t ? `, ${t.title}` : ""}`;
		}
	}
	return /* @__PURE__ */ g("div", {
		ref: M,
		"data-cal-drag": I?.draft.action,
		className: "ui-cal-scroll relative min-h-0 flex-1 overflow-auto",
		style: w.timeZone && !Y ? { "--cal-gutter": "0px" } : void 0,
		children: /* @__PURE__ */ _("div", {
			className: "flex min-h-full flex-col",
			style: { minWidth: `calc(var(--cal-gutter) + ${P.length * Ee}px)` },
			children: [/* @__PURE__ */ _("div", {
				className: "ui-cal-head border-border border-b",
				children: [
					G && /* @__PURE__ */ _("div", {
						className: "flex",
						children: [/* @__PURE__ */ g("div", {
							className: X ? "ui-cal-corner text-text-tertiary flex items-center justify-center text-2xs" : "ui-cal-corner",
							title: X ? w.timeZone : void 0,
							"aria-label": X ? w.timeZone : void 0,
							children: X
						}), l.map((e) => /* @__PURE__ */ g(se, {
							day: e,
							weekday: je.format(e),
							isToday: D(e, w.now),
							grow: K ? A.length : 1,
							onOpen: () => w.openDay(e),
							bordered: K
						}, O(e)))]
					}),
					K && /* @__PURE__ */ _("div", {
						className: "flex",
						children: [/* @__PURE__ */ g("div", {
							className: X && !G ? "ui-cal-corner text-text-tertiary flex items-center justify-center text-2xs" : "ui-cal-corner",
							title: !G && X ? w.timeZone : void 0,
							"aria-label": !G && X ? w.timeZone : void 0,
							children: G ? void 0 : X
						}), P.map((e, t) => /* @__PURE__ */ g(ce, {
							resource: w.resourceById.get(e.resourceId ?? ""),
							sub: t % A.length !== 0
						}, e.key))]
					}),
					z.count > 0 && /* @__PURE__ */ _("div", {
						className: "border-border flex border-t",
						children: [/* @__PURE__ */ _("div", {
							className: "ui-cal-corner text-text-tertiary flex flex-col items-end justify-center gap-0.5 pr-2 text-2xs",
							children: [/* @__PURE__ */ g("span", { children: w.labels.allDay }), z.count > ae && /* @__PURE__ */ g("button", {
								type: "button",
								className: "text-accent-fg cursor-pointer hover:underline",
								"aria-expanded": N,
								onClick: () => he((e) => !e),
								children: N ? w.labels.showLess : w.labels.more(be)
							})]
						}), /* @__PURE__ */ g("div", {
							className: "relative flex-1",
							style: { height: B * v + 4 },
							children: z.runs.map((e) => {
								let t = z.lanes.get(e.id) ?? 0;
								if (t >= B) return null;
								let n = P[e.start], r = P[e.end - 1];
								return /* @__PURE__ */ g(f, {
									event: e.event,
									compact: !0,
									continuesBefore: !!n && T(e.event.start, e.event.end, n.day)?.continuesBefore,
									continuesAfter: !!r && T(e.event.start, e.event.end, r.day)?.continuesAfter,
									style: {
										top: t * v + 2,
										height: v - 3,
										left: `calc(${e.start / P.length * 100}% + 2px)`,
										width: `calc(${(e.end - e.start) / P.length * 100}% - 4px)`,
										justifyContent: "center"
									},
									onClick: () => w.clickEvent(e.event),
									onKeyDown: (t) => {
										(t.key === "Enter" || t.key === " ") && (t.preventDefault(), w.clickEvent(e.event));
									}
								}, e.id);
							})
						})]
					})
				]
			}), /* @__PURE__ */ _("div", {
				className: "flex flex-1",
				children: [/* @__PURE__ */ _("div", {
					className: "ui-cal-gutter relative",
					style: { height: De },
					"aria-hidden": "true",
					children: [
						X && !G && !K && /* @__PURE__ */ g("span", {
							className: "text-text-tertiary absolute top-0 right-2 text-2xs",
							"aria-hidden": "true",
							children: X
						}),
						Y && Z.map((e) => {
							let n = w.dates.parts(w.dates.dateAtMinutes(Y.day, e));
							return /* @__PURE__ */ g("span", {
								className: "text-text-tertiary font-mono absolute right-2 -translate-y-1/2 text-2xs",
								style: { top: (e - Y.bounds.min) * j },
								children: t(n.hour * 60 + n.minute, w)
							}, e);
						}),
						!w.timeZone && Z.map((e) => /* @__PURE__ */ g("span", {
							className: "text-text-tertiary font-mono absolute right-2 -translate-y-1/2 text-2xs",
							style: { top: (e - k.min) * j },
							children: t(e, w)
						}, e))
					]
				}), /* @__PURE__ */ _("div", {
					role: "group",
					"aria-roledescription": "time grid",
					"aria-label": le,
					"aria-describedby": me,
					tabIndex: 0,
					className: "ui-cal-lines ui-cal-surface relative flex flex-1 select-none focus-visible:outline-none",
					style: Oe,
					onPointerDown: F.onPointerDown,
					onFocus: F.onGridFocus,
					onBlur: F.onGridBlur,
					onKeyDown: F.onGridKeyDown,
					children: [
						/* @__PURE__ */ g("span", {
							id: me,
							className: "sr-only",
							children: w.labels.gridHelp
						}),
						/* @__PURE__ */ g("span", {
							className: "sr-only",
							"aria-live": "polite",
							children: Pe
						}),
						P.map((t, r) => {
							let i = ye[r], o = t.bounds ?? w.bounds, s = Te[r] ? 72 : 0, c = Te[r] ? J.axes[r].minutes : [], l = D(t.day, w.now), u = K && r % A.length !== 0;
							return /* @__PURE__ */ _("div", {
								"data-cal-col": r,
								"data-today": l || void 0,
								"data-subcol": u || void 0,
								className: "ui-cal-col flex-1",
								style: {
									minWidth: Ee,
									height: (o.max - o.min) * j
								},
								children: [
									c.map((e) => /* @__PURE__ */ g("span", {
										className: "ui-cal-zone-label",
										style: { top: (e - o.min) * j },
										"aria-hidden": "true",
										children: n(w.dates.dateAtMinutes(t.day, e), w)
									}, `label-${e}`)),
									i.outside.map(([e, t]) => /* @__PURE__ */ g("div", {
										className: "ui-cal-outside",
										"aria-hidden": "true",
										style: {
											left: 0,
											right: 0,
											top: (e - o.min) * j,
											height: (t - e) * j
										}
									}, `o${e}`)),
									i.blocks.map((e) => {
										let t = i.blockLayout?.get(e.item.id);
										return /* @__PURE__ */ g(d, {
											block: e.item,
											resizeEdge: "bottom",
											continuesAfter: e.continuesAfter,
											dragging: I?.itemId === e.item.id,
											style: {
												top: (e.start - o.min) * j,
												height: Math.max((e.end - e.start) * j, 4),
												left: t ? `calc(${t.column / t.columns * 100}% + ${s * (1 - t.column / t.columns) + 1}px)` : s,
												width: t ? `calc(${t.span / t.columns * 100}% - ${s * t.span / t.columns + 4}px)` : s ? `calc(100% - ${s}px)` : "100%"
											},
											onKeyDown: (t) => F.onItemKeyDown(t, "availability", e.item.id, r),
											onClick: (t) => {
												t.detail === 0 && w.clickBlock(e.item);
											}
										}, e.item.id);
									}),
									/* @__PURE__ */ g("div", {
										style: s ? { left: s } : void 0,
										className: e("absolute inset-0", R && "ui-cal-muted-layer"),
										children: i.placed.map((e) => {
											let t = i.layout.get(e.item.id), n = Math.max((e.end - e.start) * j, y);
											return /* @__PURE__ */ g(f, {
												event: e.item,
												compact: n < oe,
												resizeEdge: "bottom",
												continuesBefore: e.continuesBefore,
												continuesAfter: e.continuesAfter,
												dragging: I?.itemId === e.item.id,
												style: {
													top: (e.start - o.min) * j + 1,
													height: n - 2,
													left: t ? `calc(${t.column / t.columns * 100}% + 1px)` : 1,
													width: t ? `calc(${t.span / t.columns * 100}% - 5px)` : "calc(100% - 5px)"
												},
												onKeyDown: (t) => F.onItemKeyDown(t, "event", e.item.id, r),
												onClick: (t) => {
													t.detail === 0 && w.clickEvent(e.item);
												}
											}, e.item.id);
										})
									}),
									i.earlier > 0 && /* @__PURE__ */ g("span", {
										className: "ui-cal-overflow",
										"data-edge": "top",
										"data-cal-ignore": !0,
										children: w.labels.earlier(i.earlier)
									}),
									i.later > 0 && /* @__PURE__ */ g("span", {
										className: "ui-cal-overflow",
										"data-edge": "bottom",
										"data-cal-ignore": !0,
										children: w.labels.later(i.later)
									}),
									l && Me && Q >= o.min && Q <= o.max && /* @__PURE__ */ g("div", {
										className: "ui-cal-now",
										"data-axis": "y",
										"data-dot": !u || void 0,
										style: { top: (Q - o.min) * j }
									}),
									$ && a(Ne, t.resourceId, { emptyMatchesAll: !0 }) && (() => {
										let e = x($, t.day, o.min, o.max, T);
										return !e || typeof e != "object" ? null : /* @__PURE__ */ g(p, {
											draft: $,
											invalid: I?.invalid,
											style: {
												top: (e.start - o.min) * j + 1,
												height: Math.max((e.end - e.start) * j - 2, y),
												left: s + 1,
												right: 4
											}
										});
									})(),
									L?.column === r && /* @__PURE__ */ g("div", {
										"data-cal-cursor": !0,
										className: "ui-cal-cursor",
										style: {
											left: s,
											right: 0,
											top: (L.start - o.min) * j,
											height: (L.end - L.start) * j
										}
									})
								]
							}, t.key);
						})
					]
				})]
			})]
		})
	});
}
function se({ day: t, weekday: n, isToday: r, grow: i, bordered: a, onOpen: o }) {
	let s = u();
	return /* @__PURE__ */ g("div", {
		className: e("flex min-w-0 items-center justify-center py-1.5", a && "border-border border-l"),
		style: { flex: `${i} 1 0` },
		children: /* @__PURE__ */ _("button", {
			type: "button",
			onClick: o,
			"aria-label": s.dates.formatLongDate(t, s.locale),
			"aria-current": r ? "date" : void 0,
			className: "hover:bg-bg-hover flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors duration-[100ms]",
			children: [/* @__PURE__ */ g("span", {
				className: e("text-2xs font-medium uppercase", r ? "text-accent-fg" : "text-text-tertiary"),
				children: n
			}), /* @__PURE__ */ g("span", {
				className: e("flex h-6 w-6 items-center justify-center rounded-full text-sm font-semibold", r ? "bg-accent text-text-on-accent" : "text-text-primary"),
				children: s.dates.parts(t).day
			})]
		})
	});
}
function ce({ resource: t, sub: n }) {
	let r = u();
	return /* @__PURE__ */ _("div", {
		className: e("border-border flex min-w-0 flex-1 items-center gap-1.5 border-l px-2 py-1.5", n && "ui-cal-subhead"),
		style: { minWidth: r.resourceMinWidth },
		title: t?.title,
		children: [t?.tone && /* @__PURE__ */ g("span", {
			...l("ui-cal-dot", t.tone),
			"aria-hidden": "true"
		}), /* @__PURE__ */ _("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ g("span", {
				className: "text-text-primary block truncate text-xs font-medium",
				children: t?.title
			}), t?.description && /* @__PURE__ */ g("span", {
				className: "text-text-tertiary block truncate text-2xs",
				children: t.description
			})]
		})]
	});
}
//#endregion
export { S as TimeGrid };
