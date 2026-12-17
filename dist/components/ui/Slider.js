import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlName as n } from "./useNamedControl.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { useId as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/Slider.tsx
var s = new Set([
	"ArrowLeft",
	"ArrowRight",
	"ArrowUp",
	"ArrowDown",
	"Home",
	"End",
	"PageUp",
	"PageDown"
]);
function c({ min: c, max: l, step: u = 1, value: d, defaultValue: f, onValueChange: p, onChange: m, onValueCommit: h, label: g, "aria-label": _, "aria-labelledby": v, id: y, showValue: b, className: x, ref: S, ...C }) {
	t("Slider", x);
	let [w, T] = r({
		value: d,
		defaultValue: f ?? c,
		onChange: p
	}), E = i(), D = y ?? E, O = (w - c) / (l - c) * 100;
	return /* @__PURE__ */ o("div", {
		ref: S,
		...C,
		className: e("flex flex-col gap-1.5", x),
		children: [(g || b) && /* @__PURE__ */ o("div", {
			className: "flex items-center justify-between",
			children: [g && /* @__PURE__ */ a("label", {
				htmlFor: D,
				className: "ui-field-label font-label text-xs font-medium",
				children: g
			}), b && /* @__PURE__ */ a("span", {
				className: "text-text-primary font-data text-xs",
				children: w
			})]
		}), /* @__PURE__ */ a("input", {
			id: D,
			type: "range",
			"aria-label": _,
			"aria-labelledby": n("Slider", g, _, v),
			min: c,
			max: l,
			step: u,
			value: w,
			onChange: (e) => {
				m?.(e), T(Number(e.target.value));
			},
			onPointerUp: h ? (e) => h(Number(e.target.value)) : void 0,
			onKeyUp: h ? (e) => {
				s.has(e.key) && h(Number(e.target.value));
			} : void 0,
			className: "bg-bg-tertiary [&::-webkit-slider-thumb]:bg-accent h-1.5 w-full cursor-pointer appearance-none rounded-md [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-[100ms] [&::-webkit-slider-thumb]:hover:scale-110",
			style: { background: `linear-gradient(to right, var(--accent) ${O}%, var(--bg-tertiary) ${O}%)` }
		})]
	});
}
//#endregion
export { c as Slider };
