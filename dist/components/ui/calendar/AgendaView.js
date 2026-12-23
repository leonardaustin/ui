import { cn as e } from "../../../lib/cn.js";
import { formatTimeRange as t, resourceIdsOf as n } from "../../../lib/calendar.js";
import { calendarPaint as r, useCalendarContext as i } from "./context.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/calendar/AgendaView.tsx
function s({ days: t, events: r, availability: s, label: u }) {
	let d = i(), { daySegment: f, eventsOnDay: p, getFormatter: m, isAllDayLike: h, isSameDay: g, toDateKey: _ } = d.dates, v = m(d.locale, {
		weekday: "long",
		day: "numeric",
		month: "long"
	}), y = (e) => n(e).map((e) => d.resourceById.get(e)?.title).filter(Boolean).join(", ");
	return /* @__PURE__ */ a("div", {
		className: "ui-cal-scroll min-h-0 flex-1 overflow-y-auto",
		"aria-label": u,
		role: "region",
		children: t.map((t) => {
			let n = p(r, t).map((e) => ({
				type: "event",
				value: e
			}));
			if (d.agendaShowAvailability) {
				for (let e of s) f(e.start, e.end, t) && n.push({
					type: "availability",
					value: e
				});
				n.sort((e, t) => {
					let n = Number(e.type === "event" && h(e.value)) - Number(t.type === "event" && h(t.value));
					return n ? -n : e.value.start.getTime() - t.value.start.getTime() || (e.type === "availability" ? -1 : 1);
				});
			}
			let i = g(t, d.now);
			return /* @__PURE__ */ o("section", {
				"aria-label": v.format(t),
				children: [/* @__PURE__ */ a("h3", {
					className: e("ui-cal-agenda-day border-border border-b px-3 py-1.5 text-xs font-semibold", i ? "text-accent-fg" : "text-text-primary"),
					children: /* @__PURE__ */ a("button", {
						type: "button",
						className: "cursor-pointer hover:underline",
						onClick: () => d.openDay(t),
						"aria-current": i ? "date" : void 0,
						children: v.format(t)
					})
				}), n.length === 0 ? /* @__PURE__ */ a("p", {
					className: "text-text-tertiary border-border border-b px-3 py-2 text-xs",
					children: d.labels.noEvents
				}) : /* @__PURE__ */ a("ul", {
					className: "divide-border divide-y border-border border-b",
					children: n.map((e) => /* @__PURE__ */ a("li", { children: e.type === "event" ? /* @__PURE__ */ a(c, {
						event: e.value,
						resources: y(e.value.resourceId)
					}) : /* @__PURE__ */ a(l, {
						block: e.value,
						resources: y(e.value.resourceId)
					}) }, `${e.type}:${e.value.id}`))
				})]
			}, _(t));
		})
	});
}
function c({ event: e, resources: n }) {
	let s = i(), { isAllDayLike: c } = s.dates, l = s.statusLabel(e), u = c(e) ? s.labels.allDay : t(e.start, e.end, s);
	return /* @__PURE__ */ o("div", {
		role: "button",
		tabIndex: 0,
		"aria-label": s.describeEvent(e),
		"data-status": e.status ?? "confirmed",
		...r("ui-cal-agenda-row hover:bg-bg-hover flex cursor-pointer items-start gap-3 px-3 py-2 transition-colors duration-[100ms]", s.eventColor(e)),
		onClick: () => s.clickEvent(e),
		onKeyDown: (t) => {
			(t.key === "Enter" || t.key === " ") && (t.preventDefault(), s.clickEvent(e));
		},
		children: [
			/* @__PURE__ */ a("span", {
				className: "text-text-secondary font-mono w-24 shrink-0 text-xs",
				children: u
			}),
			/* @__PURE__ */ a("span", {
				className: "ui-cal-dot mt-1",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ o("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ a("span", {
					className: "ui-cal-title block text-xs",
					children: e.title
				}), e.description && /* @__PURE__ */ a("span", {
					className: "ui-cal-meta block text-2xs",
					children: e.description
				})]
			}),
			n && /* @__PURE__ */ a("span", {
				className: "text-text-tertiary hidden max-w-40 truncate text-2xs sm:block",
				children: n
			}),
			(l || e.badge) && /* @__PURE__ */ o("span", {
				className: "flex shrink-0 gap-1",
				children: [l && /* @__PURE__ */ a("span", {
					className: "ui-cal-badge",
					children: l
				}), e.badge && /* @__PURE__ */ a("span", {
					className: "ui-cal-badge",
					children: e.badge
				})]
			})
		]
	});
}
function l({ block: n, resources: s }) {
	let c = i(), l = n.kind ?? "available", u = l === "available" ? c.labels.available : c.labels.unavailable, d = c.hasBlockClick;
	return /* @__PURE__ */ o("div", {
		role: d ? "button" : void 0,
		tabIndex: d ? 0 : void 0,
		"aria-label": c.describeBlock(n),
		...r(e("text-text-tertiary flex items-start gap-3 px-3 py-1.5 text-2xs", d && "hover:bg-bg-hover cursor-pointer transition-colors duration-[100ms]"), c.blockColor(n)),
		onClick: d ? () => c.clickBlock(n) : void 0,
		onKeyDown: d ? (e) => {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), c.clickBlock(n));
		} : void 0,
		children: [
			/* @__PURE__ */ a("span", {
				className: "font-mono w-24 shrink-0",
				children: t(n.start, n.end, c)
			}),
			/* @__PURE__ */ a("span", {
				className: e("ui-cal-agenda-swatch mt-0.5", l === "unavailable" && "ui-cal-agenda-swatch-off"),
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ o("span", {
				className: "min-w-0 flex-1 truncate",
				children: [u, n.label ? ` · ${n.label}` : ""]
			}),
			s && /* @__PURE__ */ a("span", {
				className: "hidden max-w-40 truncate sm:block",
				children: s
			})
		]
	});
}
//#endregion
export { s as AgendaView };
