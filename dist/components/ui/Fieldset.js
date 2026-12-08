import { cn as e } from "../../lib/cn.js";
import { FieldContext as t, describeField as n } from "./FieldContext.js";
import { useId as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/Fieldset.tsx
function o({ id: o, legend: s, hideLegend: c, hint: l, error: u, children: d, className: f, "aria-describedby": p, ...m }) {
	let h = r(), g = o ?? h, _ = l ? `${g}-hint` : void 0, v = u ? `${g}-error` : void 0, y = n(p, _, v);
	return /* @__PURE__ */ a("fieldset", {
		...m,
		id: g,
		"aria-describedby": y,
		className: e("min-w-0 space-y-2", f),
		children: [
			/* @__PURE__ */ i("legend", {
				className: e("text-text-primary font-label text-xs font-medium", c && "sr-only"),
				children: s
			}),
			l && /* @__PURE__ */ i("p", {
				id: _,
				className: "text-text-secondary text-xs",
				children: l
			}),
			u && /* @__PURE__ */ i("p", {
				id: v,
				className: "text-danger-fg text-xs",
				children: u
			}),
			/* @__PURE__ */ i(t.Provider, {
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
export { o as Fieldset };
