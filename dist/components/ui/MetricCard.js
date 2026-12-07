import { cn as e } from "../../lib/cn.js";
import { isTone as t, toneClasses as n } from "../../lib/tones.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/ui/MetricCard.tsx
var a = {
	positive: "success",
	negative: "danger",
	neutral: "neutral"
};
function o({ label: o, value: s, valueTone: c, sub: l, trend: u, bar: d, icon: f, iconColor: p, className: m, ref: h, ...g }) {
	let _ = t(c) ? n(c).text : "text-text-primary", v = l != null && typeof l != "boolean" && l !== "", y = u && a[u.tone], b = n(t(y) ? y : "neutral").text;
	return /* @__PURE__ */ i("div", {
		...g,
		ref: h,
		className: e("ui-glass bg-bg-card border-border relative overflow-hidden rounded-md border p-3", m),
		children: [
			f && /* @__PURE__ */ r(f, {
				"aria-hidden": "true",
				className: e("pointer-events-none absolute -right-9 -bottom-9 h-44 w-44 -rotate-45 opacity-[0.06]", p)
			}),
			/* @__PURE__ */ r("p", {
				className: "text-2xs-f text-text-tertiary font-label mb-1 font-medium tracking-wider uppercase",
				children: o
			}),
			/* @__PURE__ */ r("p", {
				className: e(_, "font-data text-xl font-bold tabular-nums"),
				children: s
			}),
			v && /* @__PURE__ */ r("p", {
				className: "text-2xs text-text-tertiary font-label mt-0.5",
				children: l
			}),
			u && /* @__PURE__ */ i("p", {
				className: "text-2xs font-label mt-1 flex items-center gap-1",
				children: [/* @__PURE__ */ r("span", {
					className: e("font-medium tabular-nums", b),
					children: u.value
				}), /* @__PURE__ */ r("span", {
					className: "text-text-tertiary",
					children: u.label
				})]
			}),
			d !== void 0 && /* @__PURE__ */ r("div", {
				className: "bg-bg-tertiary mt-2 h-[3px] overflow-hidden rounded-md",
				children: /* @__PURE__ */ r("div", {
					className: "bg-accent h-full rounded-md transition-all duration-[250ms] ease-out",
					style: { width: `${Math.min(100, Math.max(0, d))}%` }
				})
			})
		]
	});
}
//#endregion
export { o as MetricCard };
