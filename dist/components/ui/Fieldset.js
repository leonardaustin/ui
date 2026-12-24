import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { FieldContext as n, describeField as r } from "./FieldContext.js";
import { usePlacedHint as i } from "./placeHint.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/Fieldset.tsx
function c(e) {
	return t("Fieldset", e.className), /* @__PURE__ */ o(l, { ...e });
}
function l({ id: t, legend: c, hideLegend: l, hint: u, hintPlacement: d, error: f, children: p, className: m, "aria-describedby": h, ...g }) {
	let _ = a(), v = t ?? _, y = u ? `${v}-hint` : void 0, b = f ? `${v}-error` : void 0, [x, S] = i(u, y, d), C = r(h, y, b);
	return /* @__PURE__ */ s("fieldset", {
		...g,
		id: v,
		"aria-describedby": C,
		className: e("min-w-0 space-y-2", m),
		children: [
			/* @__PURE__ */ o("legend", {
				className: e("text-text-primary font-label text-xs font-medium", l && "sr-only fixed"),
				children: c
			}),
			x,
			f && /* @__PURE__ */ o("p", {
				id: b,
				className: "text-danger-fg text-xs",
				children: f
			}),
			/* @__PURE__ */ o(n.Provider, {
				value: {
					describedBy: C,
					invalid: !!f
				},
				children: p
			}),
			S
		]
	});
}
//#endregion
export { c as Fieldset, l as InternalFieldset };
