import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { FieldContext as n, describeField as r } from "./FieldContext.js";
import { useCallback as i, useId as a, useState as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/ui/FormField.tsx
function l({ id: l, label: u, hint: d, error: f, required: p, optionalLabel: m, labelPlacement: h = "above", children: g, className: _, ...v }) {
	t("FormField", _);
	let y = a(), b = l ?? y, x = d ? `${b}-hint` : void 0, S = f ? `${b}-error` : void 0, C = `${b}-label`, [w, T] = o(0), E = i(() => (T((e) => e + 1), () => T((e) => e - 1)), []), D = h === "placeholder" && typeof u == "string" && u ? u : void 0, O = {
		id: b,
		"aria-describedby": r(x, S),
		"aria-invalid": !!f || void 0,
		required: p
	};
	return /* @__PURE__ */ s(n.Provider, {
		value: {
			id: b,
			describedBy: r(x, S),
			invalid: !!f,
			required: p,
			placeholderLabel: D,
			labelId: C,
			claimLabel: E
		},
		children: /* @__PURE__ */ c("div", {
			...v,
			className: e("flex flex-col gap-1.5", _),
			children: [
				/* @__PURE__ */ c("label", {
					id: w > 0 ? C : void 0,
					htmlFor: b,
					className: e("ui-field-label font-label text-xs font-medium", D && "sr-only"),
					children: [
						u,
						p && /* @__PURE__ */ s("span", {
							"aria-hidden": "true",
							children: " *"
						}),
						!p && m && /* @__PURE__ */ c("span", { children: [" ", m] })
					]
				}),
				d && /* @__PURE__ */ s("p", {
					id: x,
					className: "text-text-secondary text-xs",
					children: d
				}),
				f && /* @__PURE__ */ s("p", {
					id: S,
					className: "text-danger-fg text-xs",
					children: f
				}),
				typeof g == "function" ? g(O) : g
			]
		})
	});
}
function u({ className: n, ...r }) {
	return t("FieldHint", n), /* @__PURE__ */ s("p", {
		...r,
		className: e("text-text-secondary text-xs", n)
	});
}
function d({ className: n, ...r }) {
	return t("FieldError", n), /* @__PURE__ */ s("p", {
		...r,
		className: e("text-danger-fg text-xs", n)
	});
}
//#endregion
export { d as FieldError, u as FieldHint, l as FormField };
