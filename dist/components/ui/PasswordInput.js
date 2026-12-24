import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useNamedControl as r } from "./useNamedControl.js";
import { usePlacedHint as i } from "./placeHint.js";
import { useFieldControl as a } from "./useFieldControl.js";
import { Stack as o } from "./Stack.js";
import { PasswordRequirements as s } from "./PasswordRequirements.js";
import { useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { Eye as d, EyeOff as f } from "lucide-react";
//#region src/components/ui/PasswordInput.tsx
function p({ showRequirements: p, label: m, error: h, icon: g, className: _, id: v, hint: y, hintPlacement: b, required: x, "aria-describedby": S, "aria-invalid": C, ref: w, ...T }) {
	t("PasswordInput", _);
	let E = a({
		id: v,
		error: h,
		hint: y,
		describedBy: S,
		invalid: C,
		required: x
	}), { inputId: D, errorId: O, hintId: k } = E, [A, j] = i(y, k, b), M = n(), [N, P] = c(!1), F = /* @__PURE__ */ u("div", {
		className: "flex flex-col gap-1.5",
		children: [
			(m || h) && /* @__PURE__ */ u("div", {
				className: "flex items-center justify-between",
				children: [m && /* @__PURE__ */ l("label", {
					htmlFor: D,
					className: "ui-field-label text-xs font-medium",
					children: m
				}), h && /* @__PURE__ */ l("p", {
					id: O,
					className: "text-2xs text-danger-fg",
					children: h
				})]
			}),
			A,
			/* @__PURE__ */ u("div", {
				className: "relative",
				children: [
					g && /* @__PURE__ */ l("span", {
						"aria-hidden": "true",
						className: "text-text-tertiary pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2",
						children: g
					}),
					/* @__PURE__ */ l("input", {
						ref: r("PasswordInput", w),
						"data-control-size": M,
						"data-has-icon": g ? "true" : void 0,
						required: E.required,
						"aria-invalid": E.invalid,
						"aria-describedby": E.describedBy,
						id: D,
						type: N ? "text" : "password",
						className: e("ui-password-input ui-sized-control bg-bg-secondary text-text-primary h-7 w-full rounded-md border px-2 pr-8 text-xs", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "ui-text-field focus:border-accent", g && "pl-7", h ? "border-danger" : "border-control", _),
						...T
					}),
					/* @__PURE__ */ l("button", {
						type: "button",
						onClick: () => P(!N),
						"data-control-size": M,
						className: "ui-password-toggle text-text-tertiary hover:text-text-primary absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer",
						"aria-label": N ? "Hide password" : "Show password",
						children: l(N ? f : d, { className: "h-3.5 w-3.5" })
					})
				]
			}),
			j
		]
	});
	return p ? /* @__PURE__ */ u(o, {
		gap: 2,
		children: [F, /* @__PURE__ */ l(s, { password: String(T.value) })]
	}) : F;
}
//#endregion
export { p as PasswordInput };
