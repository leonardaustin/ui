import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { useFieldControl as n } from "./useFieldControl.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/ui/TextInput.tsx
function a({ label: a, suggestions: o, error: s, icon: c, className: l, id: u, readOnly: d, hint: f, controlSize: p, required: m, "aria-describedby": h, "aria-invalid": g, ref: _, ...v }) {
	let y = n({
		id: u,
		error: s,
		hint: f,
		describedBy: h,
		invalid: g,
		required: m
	}), { inputId: b, errorId: x, hintId: S } = y, C = t(p);
	return /* @__PURE__ */ i("div", {
		className: "flex flex-col gap-1.5",
		children: [
			(a || s) && /* @__PURE__ */ i("div", {
				className: "flex items-center justify-between",
				children: [a && /* @__PURE__ */ r("label", {
					htmlFor: b,
					className: "ui-field-label font-label text-xs font-medium",
					children: a
				}), s && /* @__PURE__ */ r("p", {
					id: x,
					className: "text-2xs text-danger-fg",
					children: s
				})]
			}),
			f && /* @__PURE__ */ r("p", {
				id: S,
				className: "text-text-secondary text-xs",
				children: f
			}),
			/* @__PURE__ */ i("div", {
				className: "relative",
				children: [
					c && /* @__PURE__ */ r("span", {
						className: "text-text-tertiary absolute top-1/2 left-2.5 -translate-y-1/2",
						children: c
					}),
					/* @__PURE__ */ r("input", {
						ref: _,
						"data-control-size": C,
						"data-has-icon": c ? "true" : void 0,
						required: y.required,
						"aria-invalid": y.invalid,
						id: b,
						readOnly: d,
						"aria-describedby": y.describedBy,
						className: e("ui-sized-control bg-bg-secondary text-text-primary font-control h-7 w-full px-2 text-xs", "rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "focus:border-accent focus:outline-none", "disabled:cursor-not-allowed disabled:opacity-40", d && "bg-bg-primary text-text-secondary focus:border-border cursor-default border-dashed", c && "pl-7", s ? "border-danger" : !d && "border-border", d && !s && "border-border", l),
						list: o ? b + "-options" : void 0,
						...v
					}),
					o && /* @__PURE__ */ r("datalist", {
						id: b + "-options",
						children: o.map((e) => /* @__PURE__ */ r("option", { value: e }, e))
					})
				]
			})
		]
	});
}
//#endregion
export { a as TextInput };
