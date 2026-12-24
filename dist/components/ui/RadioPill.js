import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useControlName as r } from "./useNamedControl.js";
import { useControllableState as i } from "../../hooks/useControllableState.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/RadioPill.tsx
function c(e) {
	return t("RadioPill", e.className), /* @__PURE__ */ o(l, {
		...e,
		component: "RadioPill"
	});
}
function l({ component: t, options: c, label: l, value: u, defaultValue: d, onValueChange: f, disabled: p, className: m, "aria-label": h, ref: g, ..._ }) {
	let v = n(), [y, b] = i({
		value: u,
		defaultValue: d,
		onChange: (e) => f?.(e)
	}), x = p ? [] : c.filter((e) => !e.disabled), S = x.find((e) => e.value === y) ?? x[0];
	function C(e, t) {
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
		let r = x.findIndex((e) => e.value === t);
		if (r < 0) return;
		e.preventDefault();
		let i = (r + n + x.length) % x.length;
		(e.currentTarget.parentElement?.querySelectorAll("[role=\"radio\"]:enabled"))?.[i]?.focus();
		let a = x[i].value;
		a !== y && b(a);
	}
	let w = a(), T = r(t, l, h, _["aria-labelledby"]), E = /* @__PURE__ */ o("div", {
		ref: g,
		"aria-labelledby": l ? w : T,
		..._,
		role: "radiogroup",
		"aria-label": h,
		className: e("border-control inline-flex max-w-full overflow-x-auto overflow-y-hidden rounded-md border", p && "cursor-not-allowed opacity-40", m),
		children: c.map((t) => /* @__PURE__ */ o("button", {
			type: "button",
			role: "radio",
			"data-control-size": v,
			"aria-checked": t.value === y,
			tabIndex: t === S ? 0 : -1,
			disabled: p || t.disabled,
			onKeyDown: (e) => C(e, t.value),
			onClick: () => {
				t.value !== y && b(t.value);
			},
			className: e("font-control shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors duration-[100ms]", v === "comfortable" && "ui-sized-control", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]", t.disabled && !p && "cursor-not-allowed opacity-40", !p && !t.disabled && "cursor-pointer", t.value === y ? "bg-accent text-text-on-accent" : "bg-bg-secondary text-text-secondary hover:bg-bg-hover hover:text-text-primary"),
			children: t.label
		}, t.value))
	});
	return l ? /* @__PURE__ */ s("div", {
		className: "flex flex-col items-start gap-1.5",
		children: [/* @__PURE__ */ o("span", {
			id: w,
			className: "ui-field-label font-label text-xs font-medium",
			children: l
		}), E]
	}) : E;
}
//#endregion
export { l as InternalRadioPill, c as RadioPill };
