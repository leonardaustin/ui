import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { toneClasses as n } from "../../lib/tones.js";
import { chartTone as r } from "../../lib/seriesColors.js";
import { chartState as i } from "./ChartState.js";
import { checkChartName as a } from "./chartUtils.js";
import { Text as o } from "../ui/Text.js";
import { InternalStack as s } from "../ui/Stack.js";
import { InternalInline as c } from "../ui/Inline.js";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/charts/WaterfallChart.tsx
function d({ loading: d, emptyMessage: f, items: p, duration: m, formatDuration: h, selectedId: g, onSelect: _, label: v, className: y, "aria-label": b, ...x }) {
	if (t("WaterfallChart", y), a("WaterfallChart", b), d || !p.length) return i({
		loading: d,
		emptyMessage: f
	}, b);
	let S = m > 0 ? 100 / m : 0;
	return /* @__PURE__ */ u("div", {
		...x,
		className: e("ui-waterfall", y),
		role: "group",
		"aria-label": b,
		children: [/* @__PURE__ */ u("div", {
			className: "ui-waterfall-row",
			children: [
				/* @__PURE__ */ l(o, {
					tone: "secondary",
					children: v
				}),
				/* @__PURE__ */ l(o, {
					tone: "muted",
					children: h(0)
				}),
				/* @__PURE__ */ l(o, {
					tone: "muted",
					children: h(m)
				})
			]
		}), p.map((t) => {
			let i = t.id === g, a = n(r(t.tone ?? (t.error ? "red" : "accent"))), d = t.selectable === !1 ? "div" : "button";
			return /* @__PURE__ */ u(d, {
				type: d === "button" ? "button" : void 0,
				className: "ui-waterfall-row",
				"aria-pressed": d === "button" ? i : void 0,
				onClick: d === "button" ? () => _(i ? void 0 : t.id) : void 0,
				children: [
					/* @__PURE__ */ u(s, {
						as: "span",
						gap: 0,
						className: "min-w-0",
						children: [/* @__PURE__ */ u(c, {
							as: "span",
							gap: 1.5,
							align: "center",
							className: a.text,
							title: t.label,
							children: [t.icon, /* @__PURE__ */ l(o, {
								wrap: "truncate",
								children: t.label
							})]
						}), t.description && /* @__PURE__ */ l(o, {
							tone: "muted",
							size: "2xs",
							wrap: "truncate",
							children: t.description
						})]
					}),
					/* @__PURE__ */ l("span", {
						className: "ui-waterfall-track",
						"data-bar-style": t.barStyle,
						children: t.barStyle !== "none" && /* @__PURE__ */ l("span", {
							className: e(a.dot, t.barStyle === "active" && "animate-pulse-subtle"),
							"data-striped": t.barStyle === "striped" || void 0,
							style: {
								marginInlineStart: t.offset * S + "%",
								width: t.duration * S + "%"
							}
						})
					}),
					/* @__PURE__ */ l(o, {
						tone: t.error ? "danger" : "secondary",
						children: t.statusLabel ?? (t.error ? "Error · " : "") + h(t.duration)
					})
				]
			}, t.id);
		})]
	});
}
//#endregion
export { d as WaterfallChart };
