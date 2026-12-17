import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useNamedControl as r } from "./useNamedControl.js";
import { useFieldControl as i } from "./useFieldControl.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/Textarea.tsx
function s({ label: s, error: c, showCount: l, maxLength: u, value: d, className: f, id: p, hint: m, required: h, "aria-describedby": g, "aria-invalid": _, ref: v, ...y }) {
	t("Textarea", f);
	let b = i({
		id: p,
		error: c,
		hint: m,
		describedBy: g,
		invalid: _,
		required: h
	}), { inputId: x, errorId: S, hintId: C } = b, w = n(), T = typeof d == "string" ? d.length : 0;
	return /* @__PURE__ */ o("div", {
		className: "flex flex-col gap-1.5",
		children: [
			s && /* @__PURE__ */ a("label", {
				htmlFor: x,
				className: "ui-field-label font-label text-xs font-medium",
				children: s
			}),
			m && /* @__PURE__ */ a("p", {
				id: C,
				className: "text-text-secondary text-xs",
				children: m
			}),
			/* @__PURE__ */ a("textarea", {
				ref: r("Textarea", v),
				"data-control-size": w,
				required: b.required,
				"aria-invalid": b.invalid,
				"aria-describedby": b.describedBy,
				id: x,
				value: d,
				maxLength: u,
				className: e("ui-sized-control bg-bg-secondary text-text-primary font-control min-h-[72px] w-full px-2 py-1.5 text-xs", "resize-y rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "focus:border-accent focus:outline-none", c ? "border-danger" : "border-border", f),
				...y
			}),
			(!!c || l && !!u) && /* @__PURE__ */ o("div", {
				className: "flex justify-between",
				children: [c && /* @__PURE__ */ a("p", {
					id: S,
					className: "text-2xs text-danger-fg",
					children: c
				}), l && u && /* @__PURE__ */ o("p", {
					className: "text-2xs text-text-tertiary ml-auto",
					children: [
						T,
						"/",
						u
					]
				})]
			})
		]
	});
}
//#endregion
export { s as Textarea };
