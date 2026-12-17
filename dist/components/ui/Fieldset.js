import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { FieldContext as n, describeField as r } from "./FieldContext.js";
import { useId as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/Fieldset.tsx
function s(e) {
	return t("Fieldset", e.className), /* @__PURE__ */ a(c, { ...e });
}
function c({ id: t, legend: s, hideLegend: c, hint: l, error: u, children: d, className: f, "aria-describedby": p, ...m }) {
	let h = i(), g = t ?? h, _ = l ? `${g}-hint` : void 0, v = u ? `${g}-error` : void 0, y = r(p, _, v);
	return /* @__PURE__ */ o("fieldset", {
		...m,
		id: g,
		"aria-describedby": y,
		className: e("min-w-0 space-y-2", f),
		children: [
			/* @__PURE__ */ a("legend", {
				className: e("text-text-primary font-label text-xs font-medium", c && "sr-only"),
				children: s
			}),
			l && /* @__PURE__ */ a("p", {
				id: _,
				className: "text-text-secondary text-xs",
				children: l
			}),
			u && /* @__PURE__ */ a("p", {
				id: v,
				className: "text-danger-fg text-xs",
				children: u
			}),
			/* @__PURE__ */ a(n.Provider, {
				value: {
					describedBy: y,
					invalid: !!u
				},
				children: d
			})
		]
	});
}
//#endregion
export { s as Fieldset, c as InternalFieldset };
