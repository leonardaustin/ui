import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlName as n } from "./useNamedControl.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { useId as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/RadioPill.tsx
function s(e) {
	return t("RadioPill", e.className), /* @__PURE__ */ a(c, {
		...e,
		component: "RadioPill"
	});
}
function c({ component: t, options: s, label: c, value: l, defaultValue: u, onValueChange: d, disabled: f, className: p, "aria-label": m, ref: h, ...g }) {
	let [_, v] = r({
		value: l,
		defaultValue: u,
		onChange: (e) => d?.(e)
	}), y = f ? [] : s.filter((e) => !e.disabled), b = y.find((e) => e.value === _) ?? y[0];
	function x(e, t) {
		if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
		let n;
		switch (e.key) {
			case "ArrowRight":
			case "ArrowDown":
				n = 1;
				break;
			case "ArrowLeft":
			case "ArrowUp":
				n = -1;
				break;
			default: return;
		}
		let r = y.findIndex((e) => e.value === t);
		if (r < 0) return;
		e.preventDefault();
		let i = (r + n + y.length) % y.length;
		(e.currentTarget.parentElement?.querySelectorAll("[role=\"radio\"]:enabled"))?.[i]?.focus();
		let a = y[i].value;
		a !== _ && v(a);
	}
	let S = i(), C = n(t, c, m, g["aria-labelledby"]), w = /* @__PURE__ */ a("div", {
		ref: h,
		"aria-labelledby": c ? S : C,
		...g,
		role: "radiogroup",
		"aria-label": m,
		className: e("border-border inline-flex max-w-full overflow-x-auto overflow-y-hidden rounded-md border", f && "cursor-not-allowed opacity-40", p),
		children: s.map((t) => /* @__PURE__ */ a("button", {
			type: "button",
			role: "radio",
			"aria-checked": t.value === _,
			tabIndex: t === b ? 0 : -1,
			disabled: f || t.disabled,
			onKeyDown: (e) => x(e, t.value),
			onClick: () => v(t.value),
			className: e("font-control shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors duration-[100ms]", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]", t.disabled && !f && "cursor-not-allowed opacity-40", !f && !t.disabled && "cursor-pointer", t.value === _ ? "bg-accent text-text-on-accent" : "bg-bg-secondary text-text-secondary hover:bg-bg-hover hover:text-text-primary"),
			children: t.label
		}, t.value))
	});
	return c ? /* @__PURE__ */ o("div", {
		className: "flex flex-col items-start gap-1.5",
		children: [/* @__PURE__ */ a("span", {
			id: S,
			className: "ui-field-label font-label text-xs font-medium",
			children: c
		}), w]
	}) : w;
}
//#endregion
export { c as InternalRadioPill, s as RadioPill };
