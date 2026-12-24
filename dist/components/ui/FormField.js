import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { FieldContext as n, describeField as r } from "./FieldContext.js";
import { usePlacedHint as i } from "./placeHint.js";
import { useCallback as a, useId as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/FormField.tsx
function u({ id: u, label: d, hint: f, hintPlacement: p, error: m, required: h, optionalLabel: g, labelPlacement: _ = "above", children: v, className: y, ...b }) {
	t("FormField", y);
	let x = o(), S = u ?? x, C = f ? `${S}-hint` : void 0, w = m ? `${S}-error` : void 0, [T, E] = i(f, C, p), D = `${S}-label`, [O, k] = s(0), A = a(() => (k((e) => e + 1), () => k((e) => e - 1)), []), j = _ === "placeholder" && typeof d == "string" && d ? d : void 0, M = {
		id: S,
		"aria-describedby": r(C, w),
		"aria-invalid": !!m || void 0,
		required: h
	};
	return /* @__PURE__ */ c(n.Provider, {
		value: {
			id: S,
			describedBy: r(C, w),
			invalid: !!m,
			required: h,
			placeholderLabel: j,
			labelId: D,
			claimLabel: A
		},
		children: /* @__PURE__ */ l("div", {
			...b,
			className: e("flex flex-col gap-1.5", y),
			children: [
				/* @__PURE__ */ l("label", {
					id: O > 0 ? D : void 0,
					htmlFor: S,
					className: e("ui-field-label font-label text-xs font-medium", j && "sr-only"),
					children: [
						d,
						h && /* @__PURE__ */ c("span", {
							"aria-hidden": "true",
							children: " *"
						}),
						!h && g && /* @__PURE__ */ l("span", { children: [" ", g] })
					]
				}),
				T,
				m && /* @__PURE__ */ c("p", {
					id: w,
					className: "text-danger-fg text-xs",
					children: m
				}),
				typeof v == "function" ? v(M) : v,
				E
			]
		})
	});
}
function d({ className: n, ...r }) {
	return t("FieldHint", n), /* @__PURE__ */ c("p", {
		...r,
		className: e("text-text-secondary text-xs", n)
	});
}
function f({ className: n, ...r }) {
	return t("FieldError", n), /* @__PURE__ */ c("p", {
		...r,
		className: e("text-danger-fg text-xs", n)
	});
}
//#endregion
export { f as FieldError, d as FieldHint, u as FormField };
