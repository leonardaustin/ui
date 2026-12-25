import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { isTone as i, toneClasses as a } from "../../lib/tones.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { createContext as s, useContext as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/ui/MetricCard.tsx
var f = {
	positive: "success",
	negative: "danger",
	neutral: "neutral"
}, p = s(void 0);
function m({ variant: t = "cards", mobileColumns: i = 2, items: a, className: o, ...s }) {
	return r("MetricGrid", o), n(Array.isArray(a), "MetricGrid:items", "[ui/MetricGrid] Supply an items array (P8). See RULEBOOK.md#p8."), Array.isArray(a) ? /* @__PURE__ */ u(p, {
		value: t,
		children: /* @__PURE__ */ u("div", {
			...s,
			className: e("grid", i === 1 ? "ui-metric-stack grid-cols-1" : i === 3 ? "ui-metric-three grid-cols-3" : "grid-cols-2", t === "strip" ? "ui-glass bg-bg-card border-border overflow-hidden rounded-md border" : "gap-3", a.length === 4 || i !== 2 && a.length === 2 ? "sm:grid-cols-2" : a.length >= 3 && "sm:grid-cols-3", a.length >= 4 && "lg:grid-cols-4", o),
			children: a.map((e, t) => /* @__PURE__ */ u(h, { ...e }, e.id ?? t))
		})
	}) : null;
}
function h({ tone: s, iconTone: m, description: h, size: g, barLabel: _, label: v, value: y, valueTone: b, trend: x, bar: S, icon: C, className: w, ...T }) {
	r("MetricCard", w), t("MetricCard", "tone", s, "S7"), C && t("MetricCard", "iconTone", m, "S7");
	let E = c(p), D = E === "strip";
	n(E !== void 0, "MetricCard:grid", "[ui/MetricCard] Place metrics in a MetricGrid (P8). See RULEBOOK.md#p8."), n(S === void 0 || !!_?.trim(), "MetricCard:bar", "[ui/MetricCard] Give the progress bar a barLabel (A1). See RULEBOOK.md#a1.");
	let O = i(b) ? a(b).text : "text-text-primary", k = x && f[x.tone], A = a(i(k) ? k : "neutral").text, j = i(m) ? a(m).text : void 0, M = e(D ? "min-w-0 px-3 py-2" : "ui-glass bg-bg-card border-border relative overflow-hidden rounded-md border p-3", i(s) && a(s).fill, !D && g === "sm" && "p-2", T.href !== void 0 && "block cursor-pointer hover:bg-bg-hover hover:border-border-strong transition-colors duration-[100ms] focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", D && T.href !== void 0 && "ui-metric-strip-link", w), N = /* @__PURE__ */ d(l, { children: [
		D ? /* @__PURE__ */ d("div", {
			className: "flex flex-wrap items-center justify-between gap-x-2",
			children: [/* @__PURE__ */ d("span", {
				className: "text-text-secondary flex items-center gap-2 text-xs",
				children: [C && /* @__PURE__ */ u(C, {
					"aria-hidden": "true",
					className: e("h-4 w-4 shrink-0", j)
				}), v]
			}), /* @__PURE__ */ u("span", {
				className: e(O, "font-data text-lg font-bold tabular-nums"),
				children: y
			})]
		}) : /* @__PURE__ */ d(l, { children: [
			C && /* @__PURE__ */ u(C, {
				"aria-hidden": "true",
				className: e("ui-metric-watermark pointer-events-none absolute -right-9 -bottom-9 h-44 w-44 -rotate-45 opacity-[0.06]", j)
			}),
			/* @__PURE__ */ u("p", {
				className: "text-2xs-f text-text-tertiary font-label mb-1 font-medium tracking-wider uppercase",
				children: v
			}),
			/* @__PURE__ */ u("p", {
				className: e(O, "font-data text-xl font-bold tabular-nums"),
				children: y
			})
		] }),
		h && /* @__PURE__ */ u("p", {
			className: "text-2xs text-text-tertiary font-label mt-0.5",
			children: h
		}),
		x && /* @__PURE__ */ d("p", {
			className: "text-2xs font-label mt-1 flex items-center gap-1",
			children: [/* @__PURE__ */ u("span", {
				className: e("font-medium tabular-nums", A),
				children: x.value
			}), /* @__PURE__ */ u("span", {
				className: "text-text-tertiary",
				children: x.label
			})]
		}),
		S !== void 0 && /* @__PURE__ */ u("div", {
			role: _ ? "progressbar" : void 0,
			"aria-label": _,
			"aria-valuenow": _ ? Math.min(100, Math.max(0, S)) : void 0,
			className: "bg-bg-tertiary mt-2 h-[3px] overflow-hidden rounded-md",
			children: /* @__PURE__ */ u("div", {
				className: "bg-accent h-full rounded-md transition-all duration-[250ms] ease-out",
				style: { width: `${Math.min(100, Math.max(0, S))}%` }
			})
		})
	] });
	if (T.href !== void 0) return /* @__PURE__ */ u(o, {
		...T,
		className: M,
		children: N
	});
	let P = {
		...T,
		className: M,
		children: N
	};
	return delete P.href, delete P.renderLink, /* @__PURE__ */ u("div", { ...P });
}
//#endregion
export { h as MetricCard, m as MetricGrid };
