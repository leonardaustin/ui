import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useNamedControl as r } from "./useNamedControl.js";
import { InlineFormContext as i } from "./InlineFormContext.js";
import { usePlacedHint as a } from "./placeHint.js";
import { useFieldControl as o } from "./useFieldControl.js";
import { useContext as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/Textarea.tsx
function u({ label: u, error: d, showCount: f, maxLength: p, value: m, className: h, id: g, hint: _, hintPlacement: v, required: y, "aria-describedby": b, "aria-invalid": x, ref: S, ...C }) {
	t("Textarea", h);
	let w = o({
		id: g,
		error: d,
		hint: _,
		describedBy: b,
		invalid: x,
		required: y
	}), { inputId: T, errorId: E, hintId: D } = w, [O, k] = a(_, D, v), A = n(), j = typeof m == "string" ? m.length : 0, M = s(i), N = (!!d || f && !!p) && /* @__PURE__ */ l("div", {
		className: "flex justify-between",
		children: [d && /* @__PURE__ */ c("p", {
			id: E,
			className: "text-2xs text-danger-fg",
			children: d
		}), f && p && /* @__PURE__ */ l("p", {
			className: "text-2xs text-text-tertiary ml-auto",
			children: [
				j,
				"/",
				p
			]
		})]
	});
	return /* @__PURE__ */ l("div", {
		className: "flex flex-col gap-1.5",
		children: [
			u && /* @__PURE__ */ c("label", {
				htmlFor: T,
				className: "ui-field-label font-label text-xs font-medium",
				children: u
			}),
			O,
			M && N,
			/* @__PURE__ */ c("textarea", {
				ref: r("Textarea", S),
				"data-control-size": A,
				required: w.required,
				"aria-invalid": w.invalid,
				"aria-describedby": w.describedBy,
				id: T,
				value: m,
				maxLength: p,
				className: e("ui-sized-control bg-bg-secondary text-text-primary font-control min-h-[72px] w-full px-2 py-1.5 text-xs", "resize-y rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "ui-text-field focus:border-accent", d ? "border-danger" : "border-control", h),
				...C
			}),
			k,
			!M && N
		]
	});
}
//#endregion
export { u as Textarea };
