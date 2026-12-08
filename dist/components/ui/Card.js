import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { Fragment as n, jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/ui/Card.tsx
var a = {
	sm: "flex flex-col gap-2",
	md: "flex flex-col gap-3",
	lg: "flex flex-col gap-4"
};
function o({ children: o, className: s, header: c, footer: l, cover: u, selected: d, flush: f = !1, bodyClassName: p, gap: m = "none", ...h }) {
	let g = t(), _ = h.as === "button", v = h.as === "a", y = _ && h.disabled, b = _ ? "span" : "div", x = e("ui-glass bg-bg-card border-border overflow-hidden rounded-md border", d && "border-accent", (_ || v) && "focus-visible:outline-accent block w-full cursor-pointer appearance-none text-left transition-colors duration-[100ms] focus-visible:outline-2 focus-visible:outline-offset-2", (_ || v) && !d && !y && "hover:border-border-strong", y && "cursor-not-allowed opacity-40", s), S = /* @__PURE__ */ i(n, { children: [
		u != null && typeof u != "boolean" && u !== "" && /* @__PURE__ */ r(b, {
			className: "block",
			children: u
		}),
		c && /* @__PURE__ */ r(b, {
			"data-control-size": g,
			className: "ui-bar border-border flex flex-col justify-center border-b px-3 py-2.5",
			children: c
		}),
		/* @__PURE__ */ r(b, {
			className: e(m === "none" ? _ && "block" : a[m], !f && "ui-surface-body p-3", p),
			children: o
		}),
		l && /* @__PURE__ */ r(b, {
			"data-control-size": g,
			className: "ui-bar border-border bg-bg-primary/50 flex flex-col justify-center border-t px-3 py-2.5",
			children: l
		})
	] });
	if (h.as === "a") {
		let { as: e, renderLink: t, ...n } = h, i = {
			...n,
			"aria-current": d ? "page" : n["aria-current"],
			className: x,
			children: S
		};
		return t ? t(i) : /* @__PURE__ */ r(e, { ...i });
	}
	if (h.as === "button") {
		let { as: e, ...t } = h;
		return /* @__PURE__ */ r(e, {
			...t,
			type: t.type ?? "button",
			"aria-pressed": d ?? t["aria-pressed"],
			className: x,
			children: S
		});
	}
	let { as: C = "div", ...w } = h;
	return /* @__PURE__ */ r(C, {
		...w,
		className: x,
		children: S
	});
}
//#endregion
export { o as Card };
