import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { useControlName as i } from "./useNamedControl.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/Slider.tsx
var c = new Set([
	"ArrowLeft",
	"ArrowRight",
	"ArrowUp",
	"ArrowDown",
	"Home",
	"End",
	"PageUp",
	"PageDown"
]);
function l({ min: l, max: u, step: d = 1, value: f, defaultValue: p, onValueChange: m, onChange: h, onValueCommit: g, label: _, "aria-label": v, "aria-labelledby": y, id: b, showValue: x, preview: S, className: C, ref: w, ...T }) {
	t("Slider", C);
	let E = n(), [D, O] = r({
		value: f,
		defaultValue: p ?? l,
		onChange: m
	}), k = a(), A = b ?? k, j = (D - l) / (u - l) * 100;
	return /* @__PURE__ */ s("div", {
		ref: w,
		...T,
		className: e("flex flex-col gap-1.5", C),
		children: [
			(_ || x) && /* @__PURE__ */ s("div", {
				className: "flex items-center justify-between",
				children: [_ && /* @__PURE__ */ o("label", {
					htmlFor: A,
					className: "ui-field-label font-label text-xs font-medium",
					children: _
				}), x && /* @__PURE__ */ o("span", {
					className: "text-text-primary font-data text-xs",
					children: D
				})]
			}),
			/* @__PURE__ */ o("input", {
				id: A,
				type: "range",
				"data-control-size": E,
				"aria-label": v,
				"aria-labelledby": i("Slider", _, v, y),
				min: l,
				max: u,
				step: d,
				value: D,
				onChange: (e) => {
					h?.(e), O(Number(e.target.value));
				},
				onPointerUp: g ? (e) => g(Number(e.target.value)) : void 0,
				onKeyUp: g ? (e) => {
					c.has(e.key) && g(Number(e.target.value));
				} : void 0,
				className: "ui-slider bg-transparent [&::-webkit-slider-thumb]:bg-accent h-1.5 w-full cursor-pointer appearance-none rounded-md [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-[100ms] [&::-webkit-slider-thumb]:hover:scale-110",
				style: { backgroundImage: `linear-gradient(to right, var(--accent) ${j}%, var(--bg-tertiary) ${j}%)` }
			}),
			S === "fontSize" && /* @__PURE__ */ o("p", {
				className: "text-text-secondary mt-1",
				style: { fontSize: D },
				children: "The quick brown fox jumps over the lazy dog."
			}),
			S === "borderRadius" && /* @__PURE__ */ s("div", {
				className: "mt-1.5 flex items-center gap-3",
				children: [/* @__PURE__ */ o("div", {
					"aria-hidden": "true",
					className: "border-border bg-bg-secondary h-12 w-20 border",
					style: { borderRadius: D }
				}), /* @__PURE__ */ s("span", {
					className: "text-text-secondary text-xs",
					children: [D, "px preview"]
				})]
			})
		]
	});
}
//#endregion
export { l as Slider };
