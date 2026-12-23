import { cn as e } from "../../../lib/cn.js";
import { formatHourLabel as t, formatTime as n, formatTimeOfDay as r, matchesResource as i, packLanes as a, subtractIntervals as o } from "../../../lib/calendar.js";
import { calendarPaint as s, useCalendarContext as c } from "./context.js";
import { BlockBox as l, EventBox as ee, Ghost as u } from "./items.js";
import { useGridInteraction as d } from "./useGridInteraction.js";
import { useEffect as f, useId as te, useMemo as p, useRef as m, useState as h } from "react";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
import { ChevronDown as ne, ChevronRight as v } from "lucide-react";
//#region src/components/ui/calendar/TimelineView.tsx
var y = 34, b = 4, x = 28;
function S(e, t, n, r, i) {
	let a = i(e.start, e.end, t);
	return !a || a.endMinute <= n || a.startMinute >= r ? null : {
		item: e,
		start: Math.max(a.startMinute, n),
		end: Math.min(a.endMinute, r),
		continuesBefore: a.continuesBefore || a.startMinute < n,
		continuesAfter: a.continuesAfter || a.endMinute > r
	};
}
function C({ day: C, events: w, availability: T, label: re }) {
	let E = c(), { daySegment: D, isSameDay: ie, minutesOfDay: ae } = E.dates, O = E.dayBounds(C), k = m(null), A = E.resources.length === 0 && w.length === 0 && T.length === 0, [j, M] = h(0);
	f(() => {
		let e = k.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(() => {
			let t = e.querySelector(".ui-cal-row-head");
			M(Math.max(0, e.clientWidth - (t?.offsetWidth ?? 0)));
		});
		return t.observe(e), () => t.disconnect();
	}, [A]);
	let N = (O.max - O.min) / 60, P = Math.max(E.timelineHourWidth, j / N), F = P / 60, I = (O.max - O.min) * F, L = te(), [R, z] = h(/* @__PURE__ */ new Set()), B = p(() => {
		let e = [], t = E.resources.length ? [...E.resources] : [{
			id: "",
			title: ""
		}];
		for (let n of t) {
			let t = e.find((e) => e.name === n.group);
			t || (t = {
				name: n.group,
				resources: []
			}, e.push(t)), t.resources.push(n);
		}
		return e;
	}, [E.resources]), V = p(() => B.flatMap((e) => e.name !== void 0 && R.has(e.name) ? [] : e.resources.map((e) => ({
		key: e.id,
		day: C,
		resourceId: e.id || void 0
	}))), [
		B,
		R,
		C
	]), H = d({
		axis: "x",
		columns: V,
		pxPerMinute: F,
		scrollRef: k,
		events: p(() => new Map(w.map((e) => [e.id, e])), [w]),
		blocks: p(() => new Map(T.map((e) => [e.id, e])), [T]),
		initialColumn: 0
	}), { drag: U, cursor: W } = H, G = E.editLayer === "availability", oe = p(() => {
		let e = x / F;
		return V.map((t) => {
			let n = w.filter((e) => i(e.resourceId, t.resourceId, { emptyMatchesAll: !1 })).map((e) => S(e, C, O.min, O.max, D)).filter((e) => e !== null), r = a(n.map((t) => ({
				id: t.item.id,
				start: t.start,
				end: Math.max(t.end, t.start + e)
			}))), s = T.filter((e) => i(e.resourceId, t.resourceId, { emptyMatchesAll: !0 })).map((e) => S(e, C, O.min, O.max, D)).filter((e) => e !== null), c = G ? a(s.map((t) => ({
				id: t.item.id,
				start: t.start,
				end: Math.max(t.end, t.start + e)
			}))) : null, l = Math.max(1, r.count, c?.count ?? 0);
			return {
				placed: n,
				lanes: r,
				blocks: s,
				blockLanes: c,
				outside: E.hasAvailability && E.shadeOutsideAvailability ? o(O.min, O.max, s.map((e) => [e.start, e.end])) : [],
				laneCount: l
			};
		});
	}, [
		V,
		w,
		T,
		C,
		O.min,
		O.max,
		F,
		G,
		E.hasAvailability,
		E.shadeOutsideAvailability,
		D
	]), K = m(!1), q = E.timeZone && E.scrollToMinute !== void 0 ? E.dates.minutesOfDay(E.dates.wallDateAtMinutes(C, E.scrollToMinute)) : E.scrollToMinute, J = E.scrollAlign;
	f(() => {
		let e = k.current;
		if (!e || K.current) return;
		K.current = !0;
		let t = e.querySelector(".ui-cal-row-head")?.offsetWidth ?? 0, n = J === "center" ? (e.clientWidth - t) / 2 : 16;
		e.scrollLeft = Math.max(0, ((q ?? 480) - O.min) * F - n);
	}, [
		q,
		J,
		O.min,
		F
	]);
	let Y = [], X = Math.max(15, E.slotLabelInterval);
	for (let e = Math.ceil(O.min / X) * X; e < O.max; e += X) Y.push(e);
	let Z = ae(E.now), se = E.nowIndicator && ie(C, E.now) && Z >= O.min && Z <= O.max, Q = U?.draft, ce = Q && (Q.target === "selection" ? Q.resourceId : Q.resourceIds), le = {
		"--cal-hour": `${P}px`,
		"--cal-offset": `${-(O.min % 60 * F)}px`
	}, $ = "";
	if (W) {
		let e = V[W.column], t = e?.resourceId ? E.resourceById.get(e.resourceId) : void 0;
		$ = `${t ? `${t.title}, ` : ""}${E.timeZone ? n(E.dates.dateAtMinutes(C, W.start), E) : r(W.start)} to ${E.timeZone ? n(E.dates.dateAtMinutes(C, W.end), E) : r(W.end)}`;
	}
	function ue(e) {
		z((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}
	if (A) return /* @__PURE__ */ g("div", {
		className: "text-text-tertiary flex flex-1 items-center justify-center p-6 text-xs",
		children: E.labels.noResources
	});
	let de = 0;
	return /* @__PURE__ */ g("div", {
		ref: k,
		"data-cal-drag": U?.draft.action,
		className: "ui-cal-scroll ui-cal-timeline relative min-h-0 flex-1 overflow-auto",
		children: /* @__PURE__ */ _("div", {
			style: { width: `calc(var(--cal-row-head) + ${I}px)` },
			children: [/* @__PURE__ */ _("div", {
				className: "ui-cal-head border-border flex border-b",
				children: [/* @__PURE__ */ g("div", { className: "ui-cal-row-head ui-cal-corner-x" }), /* @__PURE__ */ g("div", {
					className: "relative h-7",
					style: { width: I },
					"aria-hidden": "true",
					children: Y.map((e) => /* @__PURE__ */ g("span", {
						className: "text-text-tertiary font-mono absolute top-1.5 text-2xs",
						style: { left: (e - O.min) * F + 4 },
						children: E.timeZone ? n(E.dates.dateAtMinutes(C, e), E) : t(e, E)
					}, e))
				})]
			}), /* @__PURE__ */ _("div", {
				role: "group",
				"aria-roledescription": "timeline",
				"aria-label": re,
				"aria-describedby": L,
				tabIndex: 0,
				className: "ui-cal-surface select-none focus-visible:outline-none",
				onPointerDown: H.onPointerDown,
				onFocus: H.onGridFocus,
				onBlur: H.onGridBlur,
				onKeyDown: H.onGridKeyDown,
				children: [
					/* @__PURE__ */ g("span", {
						id: L,
						className: "sr-only",
						children: E.labels.gridHelp
					}),
					/* @__PURE__ */ g("span", {
						className: "sr-only",
						"aria-live": "polite",
						children: $
					}),
					B.map((t) => {
						let n = t.name !== void 0 && R.has(t.name);
						return /* @__PURE__ */ _("div", { children: [t.name !== void 0 && /* @__PURE__ */ g("div", {
							className: "bg-bg-pinned border-border flex border-b",
							children: /* @__PURE__ */ _("button", {
								type: "button",
								className: "ui-cal-group text-text-secondary hover:text-text-primary flex cursor-pointer items-center gap-1 px-2 py-1 text-2xs font-semibold uppercase transition-colors duration-[100ms]",
								"aria-expanded": !n,
								onClick: () => ue(t.name),
								children: [
									g(n ? v : ne, { className: "h-3 w-3" }),
									t.name,
									/* @__PURE__ */ g("span", {
										className: "text-text-tertiary font-normal",
										children: t.resources.length
									})
								]
							})
						}), !n && t.resources.map((t) => {
							let n = de++, r = oe[n], a = V[n];
							if (!r || !a) return null;
							let o = r.laneCount * y + b * 2;
							return /* @__PURE__ */ _("div", {
								className: "border-border flex border-b",
								children: [/* @__PURE__ */ _("div", {
									className: "ui-cal-row-head flex items-center gap-1.5 px-2",
									title: t.title,
									children: [t.tone && /* @__PURE__ */ g("span", {
										...s("ui-cal-dot", t.tone),
										"aria-hidden": "true"
									}), /* @__PURE__ */ _("span", {
										className: "min-w-0",
										children: [/* @__PURE__ */ g("span", {
											className: "text-text-primary block truncate text-xs font-medium",
											children: t.title
										}), t.description && /* @__PURE__ */ g("span", {
											className: "text-text-tertiary block truncate text-2xs",
											children: t.description
										})]
									})]
								}), /* @__PURE__ */ _("div", {
									"data-cal-col": n,
									className: "ui-cal-lines-x relative shrink-0",
									style: {
										...le,
										width: I,
										height: o
									},
									children: [
										r.outside.map(([e, t]) => /* @__PURE__ */ g("div", {
											className: "ui-cal-outside",
											"aria-hidden": "true",
											style: {
												top: 0,
												bottom: 0,
												left: (e - O.min) * F,
												width: (t - e) * F
											}
										}, `o${e}`)),
										r.blocks.map((e) => {
											let t = r.blockLanes?.lanes.get(e.item.id);
											return /* @__PURE__ */ g(l, {
												block: e.item,
												resizeEdge: "right",
												continuesAfter: e.continuesAfter,
												dragging: U?.itemId === e.item.id,
												style: {
													left: (e.start - O.min) * F,
													width: Math.max((e.end - e.start) * F, 4),
													top: t === void 0 ? 0 : b + t * y,
													height: t === void 0 ? "100%" : y - 3
												},
												onKeyDown: (t) => H.onItemKeyDown(t, "availability", e.item.id, n),
												onClick: (t) => {
													t.detail === 0 && E.clickBlock(e.item);
												}
											}, e.item.id);
										}),
										/* @__PURE__ */ g("div", {
											className: e("absolute inset-0", G && "ui-cal-muted-layer"),
											children: r.placed.map((e) => {
												let t = r.lanes.lanes.get(e.item.id) ?? 0;
												return /* @__PURE__ */ g(ee, {
													event: e.item,
													compact: !1,
													dense: !0,
													resizeEdge: "right",
													continuesBefore: e.continuesBefore,
													continuesAfter: e.continuesAfter,
													dragging: U?.itemId === e.item.id,
													style: {
														left: (e.start - O.min) * F + 1,
														width: Math.max((e.end - e.start) * F, x) - 2,
														top: b + t * y,
														height: y - 3,
														justifyContent: "center"
													},
													onKeyDown: (t) => H.onItemKeyDown(t, "event", e.item.id, n),
													onClick: (t) => {
														t.detail === 0 && E.clickEvent(e.item);
													}
												}, e.item.id);
											})
										}),
										se && /* @__PURE__ */ g("div", {
											className: "ui-cal-now",
											"data-axis": "x",
											style: { left: (Z - O.min) * F }
										}),
										Q && i(ce, a.resourceId, { emptyMatchesAll: !0 }) && (() => {
											let e = S(Q, C, O.min, O.max, D);
											return e ? /* @__PURE__ */ g(u, {
												draft: Q,
												invalid: U?.invalid,
												style: {
													left: (e.start - O.min) * F + 1,
													width: Math.max((e.end - e.start) * F - 2, x),
													top: b,
													bottom: b
												}
											}) : null;
										})(),
										W?.column === n && /* @__PURE__ */ g("div", {
											"data-cal-cursor": !0,
											className: "ui-cal-cursor",
											style: {
												top: 0,
												bottom: 0,
												left: (W.start - O.min) * F,
												width: (W.end - W.start) * F
											}
										})
									]
								})]
							}, t.id || "__all");
						})] }, t.name ?? "__ungrouped");
					})
				]
			})]
		})
	});
}
//#endregion
export { C as TimelineView };
