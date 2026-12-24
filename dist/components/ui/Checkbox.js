import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { mergeRefs as r } from "../../lib/mergeRefs.js";
import { useControllableState as i } from "../../hooks/useControllableState.js";
import { useControlName as a } from "./useNamedControl.js";
import { FieldContext as o, describeField as s } from "./FieldContext.js";
import { useFieldControl as c } from "./useFieldControl.js";
import { useContext as l, useEffect as u, useMemo as d, useRef as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { Check as h, Minus as g } from "lucide-react";
//#region src/components/ui/Checkbox.tsx
function _({ id: _, checked: v, defaultChecked: y = !1, indeterminate: b, onChange: x, onCheckedChange: S, label: C, error: w, disabled: T, className: E, "aria-label": D, "aria-describedby": O, "aria-invalid": k, required: A, ref: j, ...M }) {
	t("Checkbox", E);
	let [N, P] = i({
		value: v,
		defaultValue: y,
		onChange: S
	}), F = n(), I = c({
		id: _,
		error: w,
		describedBy: O,
		invalid: k,
		required: A
	}), L = l(o), R = w && L?.invalid && L.id === I.inputId ? `${I.inputId}-checkbox-error` : I.errorId, z = f(null), B = d(() => r(z, j), [j]);
	return u(() => {
		z.current && (z.current.indeterminate = !!b);
	}, [b]), /* @__PURE__ */ m("div", {
		className: "flex w-fit flex-col gap-1.5",
		children: [/* @__PURE__ */ m("div", {
			className: e("ui-choice flex w-fit items-center gap-2.5", T ? "cursor-not-allowed opacity-40" : "cursor-pointer", E),
			"data-control-size": F,
			children: [/* @__PURE__ */ m("span", {
				className: "ui-checkbox-control",
				children: [/* @__PURE__ */ p("input", {
					...M,
					ref: B,
					id: I.inputId,
					type: "checkbox",
					checked: N,
					"aria-checked": b ? "mixed" : N,
					"aria-label": D,
					"aria-labelledby": a("Checkbox", C || L?.labelId, D, M["aria-labelledby"]),
					"aria-describedby": s(I.describedBy, R),
					"aria-invalid": I.invalid,
					disabled: T,
					required: I.required,
					onChange: (e) => {
						x?.(e), P(e.target.checked);
					},
					className: "ui-checkbox-input"
				}), /* @__PURE__ */ p("span", {
					className: "ui-checkbox-decoration",
					"aria-hidden": "true",
					children: b ? /* @__PURE__ */ p(g, { className: "h-3 w-3" }) : N ? /* @__PURE__ */ p(h, { className: "h-3 w-3" }) : null
				})]
			}), C && /* @__PURE__ */ p("label", {
				htmlFor: I.inputId,
				className: e("text-text-primary text-xs", T ? "cursor-not-allowed" : "cursor-pointer"),
				children: C
			})]
		}), w && /* @__PURE__ */ p("p", {
			id: R,
			className: "text-2xs text-danger-fg",
			children: w
		})]
	});
}
//#endregion
export { _ as Checkbox };
