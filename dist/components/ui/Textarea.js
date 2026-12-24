import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { placeHint as r } from "./placeHint.js";
import { useNamedControl as i } from "./useNamedControl.js";
import { useFieldControl as a } from "./useFieldControl.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/Textarea.tsx
function c({ label: c, error: l, showCount: u, maxLength: d, value: f, className: p, id: m, hint: h, hintPlacement: g, required: _, "aria-describedby": v, "aria-invalid": y, ref: b, ...x }) {
	t("Textarea", p);
	let S = a({
		id: m,
		error: l,
		hint: h,
		describedBy: v,
		invalid: y,
		required: _
	}), { inputId: C, errorId: w, hintId: T } = S, [E, D] = r(h, T, g), O = n(), k = typeof f == "string" ? f.length : 0;
	return /* @__PURE__ */ s("div", {
		className: "flex flex-col gap-1.5",
		children: [
			c && /* @__PURE__ */ o("label", {
				htmlFor: C,
				className: "ui-field-label font-label text-xs font-medium",
				children: c
			}),
			E,
			/* @__PURE__ */ o("textarea", {
				ref: i("Textarea", b),
				"data-control-size": O,
				required: S.required,
				"aria-invalid": S.invalid,
				"aria-describedby": S.describedBy,
				id: C,
				value: f,
				maxLength: d,
				className: e("ui-sized-control bg-bg-secondary text-text-primary font-control min-h-[72px] w-full px-2 py-1.5 text-xs", "resize-y rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "focus:border-accent focus:outline-none", l ? "border-danger" : "border-border", p),
				...x
			}),
			D,
			(!!l || u && !!d) && /* @__PURE__ */ s("div", {
				className: "flex justify-between",
				children: [l && /* @__PURE__ */ o("p", {
					id: w,
					className: "text-2xs text-danger-fg",
					children: l
				}), u && d && /* @__PURE__ */ s("p", {
					className: "text-2xs text-text-tertiary ml-auto",
					children: [
						k,
						"/",
						d
					]
				})]
			})
		]
	});
}
//#endregion
export { c as Textarea };
