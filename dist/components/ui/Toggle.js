import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useControlName as r } from "./useNamedControl.js";
import { useControllableState as i } from "../../hooks/useControllableState.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/Toggle.tsx
function s({ checked: s, defaultChecked: c = !1, onCheckedChange: l, disabled: u, label: d, onClick: f, className: p, ...m }) {
	t("Toggle", p);
	let h = n(), [g, _] = i({
		value: s,
		defaultValue: c,
		onChange: l
	});
	return /* @__PURE__ */ o("label", {
		className: e("flex w-fit items-center", u ? "cursor-not-allowed opacity-40" : "cursor-pointer", p),
		style: { gap: 10 },
		children: [/* @__PURE__ */ a("button", {
			...m,
			type: "button",
			"aria-labelledby": r("Toggle", d, m["aria-label"], m["aria-labelledby"]),
			role: "switch",
			"aria-checked": g,
			"data-control-size": h,
			disabled: u,
			onClick: (e) => {
				f?.(e), e.defaultPrevented || _(!g);
			},
			className: e("ui-switch relative shrink-0 rounded-full border transition-colors duration-[100ms]", "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", g ? "bg-accent border-accent" : "bg-bg-tertiary ui-switch-off", !u && "cursor-pointer"),
			children: /* @__PURE__ */ a("span", { className: "ui-switch-knob absolute top-1/2 rounded-full transition-[left] duration-[100ms]" })
		}), d && /* @__PURE__ */ a("span", {
			className: "text-text-secondary text-xs",
			children: d
		})]
	});
}
//#endregion
export { s as Toggle };
