import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useNamedControl as r } from "./useNamedControl.js";
import { useFieldControl as i } from "./useFieldControl.js";
import { Stack as a } from "./Stack.js";
import { PasswordRequirements as o } from "./PasswordRequirements.js";
import { useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
import { Eye as u, EyeOff as d } from "lucide-react";
//#region src/components/ui/PasswordInput.tsx
function f({ showRequirements: f, label: p, error: m, icon: h, className: g, id: _, hint: v, required: y, "aria-describedby": b, "aria-invalid": x, ref: S, ...C }) {
	t("PasswordInput", g);
	let w = i({
		id: _,
		error: m,
		hint: v,
		describedBy: b,
		invalid: x,
		required: y
	}), { inputId: T, errorId: E, hintId: D } = w, O = n(), [k, A] = s(!1), j = /* @__PURE__ */ l("div", {
		className: "flex flex-col gap-1.5",
		children: [
			v && /* @__PURE__ */ c("p", {
				id: D,
				className: "text-text-secondary text-xs",
				children: v
			}),
			(p || m) && /* @__PURE__ */ l("div", {
				className: "flex items-center justify-between",
				children: [p && /* @__PURE__ */ c("label", {
					htmlFor: T,
					className: "ui-field-label text-xs font-medium",
					children: p
				}), m && /* @__PURE__ */ c("p", {
					id: E,
					className: "text-2xs text-danger-fg",
					children: m
				})]
			}),
			/* @__PURE__ */ l("div", {
				className: "relative",
				children: [
					h && /* @__PURE__ */ c("span", {
						"aria-hidden": "true",
						className: "text-text-tertiary pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2",
						children: h
					}),
					/* @__PURE__ */ c("input", {
						ref: r("PasswordInput", S),
						"data-control-size": O,
						"data-has-icon": h ? "true" : void 0,
						required: w.required,
						"aria-invalid": w.invalid,
						"aria-describedby": w.describedBy,
						id: T,
						type: k ? "text" : "password",
						className: e("ui-password-input ui-sized-control bg-bg-secondary text-text-primary h-7 w-full rounded-md border px-2 pr-8 text-xs", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "focus:border-accent focus:outline-none", h && "pl-7", m ? "border-danger" : "border-border", g),
						...C
					}),
					/* @__PURE__ */ c("button", {
						type: "button",
						onClick: () => A(!k),
						"data-control-size": O,
						className: "ui-password-toggle text-text-tertiary hover:text-text-primary absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer",
						"aria-label": k ? "Hide password" : "Show password",
						children: c(k ? d : u, { className: "h-3.5 w-3.5" })
					})
				]
			})
		]
	});
	return f ? /* @__PURE__ */ l(a, {
		gap: 2,
		children: [j, /* @__PURE__ */ c(o, { password: String(C.value) })]
	}) : j;
}
//#endregion
export { f as PasswordInput };
