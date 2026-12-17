import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useNamedControl as r } from "./useNamedControl.js";
import { useFieldControl as i } from "./useFieldControl.js";
import { useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Eye as c, EyeOff as l } from "lucide-react";
//#region src/components/ui/PasswordInput.tsx
function u({ label: u, error: d, className: f, id: p, hint: m, required: h, "aria-describedby": g, "aria-invalid": _, ref: v, ...y }) {
	t("PasswordInput", f);
	let b = i({
		id: p,
		error: d,
		hint: m,
		describedBy: g,
		invalid: _,
		required: h
	}), { inputId: x, errorId: S, hintId: C } = b, w = n(), [T, E] = a(!1);
	return /* @__PURE__ */ s("div", {
		className: "flex flex-col gap-1.5",
		children: [
			m && /* @__PURE__ */ o("p", {
				id: C,
				className: "text-text-secondary text-xs",
				children: m
			}),
			(u || d) && /* @__PURE__ */ s("div", {
				className: "flex items-center justify-between",
				children: [u && /* @__PURE__ */ o("label", {
					htmlFor: x,
					className: "ui-field-label text-xs font-medium",
					children: u
				}), d && /* @__PURE__ */ o("p", {
					id: S,
					className: "text-2xs text-danger-fg",
					children: d
				})]
			}),
			/* @__PURE__ */ s("div", {
				className: "relative",
				children: [/* @__PURE__ */ o("input", {
					ref: r("PasswordInput", v),
					"data-control-size": w,
					required: b.required,
					"aria-invalid": b.invalid,
					"aria-describedby": b.describedBy,
					id: x,
					type: T ? "text" : "password",
					className: e("ui-password-input ui-sized-control bg-bg-secondary text-text-primary h-7 w-full rounded-md border px-2 pr-8 text-xs", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "focus:border-accent focus:outline-none", d ? "border-danger" : "border-border", f),
					...y
				}), /* @__PURE__ */ o("button", {
					type: "button",
					onClick: () => E(!T),
					"data-control-size": w,
					className: "ui-password-toggle text-text-tertiary hover:text-text-primary absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer",
					"aria-label": T ? "Hide password" : "Show password",
					children: o(T ? l : c, { className: "h-3.5 w-3.5" })
				})]
			})
		]
	});
}
//#endregion
export { u as PasswordInput };
