import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { usePlacedHint as r } from "./placeHint.js";
import { useNamedControl as i } from "./useNamedControl.js";
import { useFieldControl as a } from "./useFieldControl.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/TextInput.tsx
function c({ label: c, suggestions: l, error: u, icon: d, className: f, id: p, readOnly: m, hint: h, hintPlacement: g, required: _, "aria-describedby": v, "aria-invalid": y, ref: b, ...x }) {
	t("TextInput", f);
	let S = a({
		id: p,
		error: u,
		hint: h,
		describedBy: v,
		invalid: y,
		required: _
	}), { inputId: C, errorId: w, hintId: T } = S, [E, D] = r(h, T, g), O = n();
	return /* @__PURE__ */ s("div", {
		className: "flex flex-col gap-1.5",
		children: [
			(c || u) && /* @__PURE__ */ s("div", {
				className: "flex items-center justify-between",
				children: [c && /* @__PURE__ */ o("label", {
					htmlFor: C,
					className: "ui-field-label font-label text-xs font-medium",
					children: c
				}), u && /* @__PURE__ */ o("p", {
					id: w,
					className: "text-2xs text-danger-fg",
					children: u
				})]
			}),
			E,
			/* @__PURE__ */ s("div", {
				className: "relative",
				children: [
					d && /* @__PURE__ */ o("span", {
						className: "text-text-tertiary absolute top-1/2 left-2.5 -translate-y-1/2",
						children: d
					}),
					/* @__PURE__ */ o("input", {
						ref: i("TextInput", b),
						"data-control-size": O,
						"data-has-icon": d ? "true" : void 0,
						required: S.required,
						"aria-invalid": S.invalid,
						id: C,
						readOnly: m,
						"aria-describedby": S.describedBy,
						className: e("ui-sized-control bg-bg-secondary text-text-primary font-control h-7 w-full px-2 text-xs", "rounded-md border", "placeholder:text-text-placeholder", "transition-colors duration-[100ms]", "ui-text-field focus:border-accent", "disabled:cursor-not-allowed disabled:opacity-40", m && "bg-bg-primary text-text-secondary cursor-default border-dashed", d && "pl-7", u ? "border-danger" : !m && "border-control", m && !u && "border-control", f),
						list: l ? C + "-options" : void 0,
						...x
					}),
					l && /* @__PURE__ */ o("datalist", {
						id: C + "-options",
						children: l.map((e) => /* @__PURE__ */ o("option", { value: e }, e))
					})
				]
			}),
			D
		]
	});
}
//#endregion
export { c as TextInput };
