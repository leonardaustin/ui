import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { useNamedControl as r } from "./useNamedControl.js";
import { useFieldControl as i } from "./useFieldControl.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/TextInput.tsx
function s({ label: s, suggestions: c, error: l, icon: u, className: d, id: f, readOnly: p, hint: m, required: h, "aria-describedby": g, "aria-invalid": _, ref: v, ...y }) {
	t("TextInput", d);
	let b = i({
		id: f,
		error: l,
		hint: m,
		describedBy: g,
		invalid: _,
		required: h
	}), { inputId: x, errorId: S, hintId: C } = b, w = n();
	return /* @__PURE__ */ o("div", {
		className: "flex flex-col gap-1.5",
		children: [
			(s || l) && /* @__PURE__ */ o("div", {
				className: "flex items-center justify-between",
				children: [s && /* @__PURE__ */ a("label", {
					htmlFor: x,
					className: "ui-field-label font-label text-xs font-medium",
					children: s
				}), l && /* @__PURE__ */ a("p", {
					id: S,
					className: "text-2xs text-danger-fg",
					children: l
				})]
			}),
			m && /* @__PURE__ */ a("p", {
				id: C,
				className: "text-text-secondary text-xs",
				children: m
			}),
			/* @__PURE__ */ o("div", {
				className: "relative",
				children: [
					u && /* @__PURE__ */ a("span", {
						className: "text-text-tertiary absolute top-1/2 left-2.5 -translate-y-1/2",
						children: u
					}),
					/* @__PURE__ */ a("input", {
						ref: r("TextInput", v),
						"data-control-size": w,
						"data-has-icon": u ? "true" : void 0,
						required: b.required,
						"aria-invalid": b.invalid,
						id: x,
						readOnly: p,
						"aria-describedby": b.describedBy,
						className: e("ui-sized-control bg-bg-secondary text-text-primary font-control h-7 w-full px-2 text-xs", "rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "focus:border-accent focus:outline-none", "disabled:cursor-not-allowed disabled:opacity-40", p && "bg-bg-primary text-text-secondary focus:border-border cursor-default border-dashed", u && "pl-7", l ? "border-danger" : !p && "border-border", p && !l && "border-border", d),
						list: c ? x + "-options" : void 0,
						...y
					}),
					c && /* @__PURE__ */ a("datalist", {
						id: x + "-options",
						children: c.map((e) => /* @__PURE__ */ a("option", { value: e }, e))
					})
				]
			})
		]
	});
}
//#endregion
export { s as TextInput };
