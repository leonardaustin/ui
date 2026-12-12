import { cn as e } from "../../lib/cn.js";
import { isTone as t, toneClasses as n } from "../../lib/tones.js";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/MetricCard.tsx
var o = {
	positive: "success",
	negative: "danger",
	neutral: "neutral"
};
function s({ label: s, value: c, valueTone: l, sub: u, trend: d, bar: f, icon: p, iconColor: m, className: h, ...g }) {
	let _ = t(l) ? n(l).text : "text-text-primary", v = u != null && typeof u != "boolean" && u !== "", y = d && o[d.tone], b = n(t(y) ? y : "neutral").text, x = e("ui-glass bg-bg-card border-border relative overflow-hidden rounded-md border p-3", g.href !== void 0 && "block cursor-pointer hover:bg-bg-hover hover:border-border-strong transition-colors duration-[100ms] focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", h), S = /* @__PURE__ */ a(r, { children: [
		p && /* @__PURE__ */ i(p, {
			"aria-hidden": "true",
			className: e("pointer-events-none absolute -right-9 -bottom-9 h-44 w-44 -rotate-45 opacity-[0.06]", m)
		}),
		/* @__PURE__ */ i("p", {
			className: "text-2xs-f text-text-tertiary font-label mb-1 font-medium tracking-wider uppercase",
			children: s
		}),
		/* @__PURE__ */ i("p", {
			className: e(_, "font-data text-xl font-bold tabular-nums"),
			children: c
		}),
		v && /* @__PURE__ */ i("p", {
			className: "text-2xs text-text-tertiary font-label mt-0.5",
			children: u
		}),
		d && /* @__PURE__ */ a("p", {
			className: "text-2xs font-label mt-1 flex items-center gap-1",
			children: [/* @__PURE__ */ i("span", {
				className: e("font-medium tabular-nums", b),
				children: d.value
			}), /* @__PURE__ */ i("span", {
				className: "text-text-tertiary",
				children: d.label
			})]
		}),
		f !== void 0 && /* @__PURE__ */ i("div", {
			className: "bg-bg-tertiary mt-2 h-[3px] overflow-hidden rounded-md",
			children: /* @__PURE__ */ i("div", {
				className: "bg-accent h-full rounded-md transition-all duration-[250ms] ease-out",
				style: { width: `${Math.min(100, Math.max(0, f))}%` }
			})
		})
	] });
	if (g.href !== void 0) {
		let { renderLink: e, ...t } = g, n = {
			...t,
			className: x,
			children: S
		};
		return e ? e(n) : /* @__PURE__ */ i("a", { ...n });
	}
	let C = {
		...g,
		className: x,
		children: S
	};
	return delete C.href, delete C.renderLink, /* @__PURE__ */ i("div", { ...C });
}
//#endregion
export { s as MetricCard };
