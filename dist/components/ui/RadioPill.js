import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { useControlName as i } from "./useNamedControl.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/RadioPill.tsx
function c(e) {
	return t("RadioPill", e.className), /* @__PURE__ */ o(l, {
		...e,
		component: "RadioPill"
	});
}
function l({ component: t, icons: c, options: l, label: u, value: d, defaultValue: f, onValueChange: p, disabled: m, className: h, "aria-label": g, ref: _, ...v }) {
	let y = n(), [b, x] = r({
		value: d,
		defaultValue: f,
		onChange: (e) => p?.(e)
	}), S = m ? [] : l.filter((e) => !e.disabled), C = S.find((e) => e.value === b) ?? S[0];
	function w(e, t) {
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
		let r = S.findIndex((e) => e.value === t);
		if (r < 0) return;
		e.preventDefault();
		let i = (r + n + S.length) % S.length;
		(e.currentTarget.parentElement?.querySelectorAll("[role=\"radio\"]:enabled"))?.[i]?.focus();
		let a = S[i].value;
		a !== b && x(a);
	}
	let T = a(), E = i(t, u, g, v["aria-labelledby"]), D = /* @__PURE__ */ o("div", {
		ref: _,
		"aria-labelledby": u ? T : E,
		...v,
		role: "radiogroup",
		"aria-label": g,
		className: e(c ? "ui-icon-switch" : "border-control inline-flex max-w-full overflow-x-auto overflow-y-hidden rounded-md border", m && "cursor-not-allowed opacity-40", h),
		...c && { style: { "--selected": l.findIndex((e) => e.value === b) } },
		children: l.map((t) => {
			let n = c?.[t.value];
			return /* @__PURE__ */ o("button", {
				type: "button",
				role: "radio",
				"aria-label": n && t.label,
				"data-control-size": y,
				"aria-checked": t.value === b,
				tabIndex: t === C ? 0 : -1,
				disabled: m || t.disabled,
				onKeyDown: (e) => w(e, t.value),
				onClick: () => {
					t.value !== b && x(t.value);
				},
				className: e(!n && "font-control shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors duration-[100ms]", y === "comfortable" && "ui-sized-control", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]", t.disabled && !m && "cursor-not-allowed opacity-40", !m && !t.disabled && "cursor-pointer", !n && (t.value === b ? "ui-accent-segment bg-accent text-text-on-accent" : "bg-bg-secondary text-text-secondary hover:bg-bg-hover hover:text-text-primary")),
				children: n ? /* @__PURE__ */ o(n, { className: "h-3.5 w-3.5" }) : t.label
			}, t.value);
		})
	});
	return u ? /* @__PURE__ */ s("div", {
		className: "flex flex-col items-start gap-1.5",
		children: [/* @__PURE__ */ o("span", {
			id: T,
			className: "ui-field-label font-label text-xs font-medium",
			children: u
		}), D]
	}) : D;
}
//#endregion
export { l as InternalRadioPill, c as RadioPill };
