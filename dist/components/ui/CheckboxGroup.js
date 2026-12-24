import { useClassNameWarning as e } from "../../lib/dev.js";
import { useControllableState as t } from "../../hooks/useControllableState.js";
import { Checkbox as n } from "./Checkbox.js";
import { InternalFieldset as r } from "./Fieldset.js";
import { useId as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/CheckboxGroup.tsx
var c = [];
function l({ name: l, id: u, options: d, value: f, defaultValue: p = c, onValueChange: m, disabled: h, ...g }) {
	e("CheckboxGroup", g.className);
	let _ = i(), v = u ?? _, [y, b] = t({
		value: f,
		defaultValue: p,
		onChange: m
	});
	function x(e, t) {
		let n = d.map((e) => e.value);
		b([...n.filter((n) => n === e ? t : y.includes(n)), ...y.filter((e) => !n.includes(e))]);
	}
	return /* @__PURE__ */ o(r, {
		...g,
		id: v,
		disabled: h,
		children: d.map(({ value: e, label: t, description: r, ...i }, c) => {
			let u = r ? `${v}-${c}-description` : void 0;
			return /* @__PURE__ */ o(n, {
				id: `${v}-${c}`,
				name: l,
				value: e,
				checked: y.includes(e),
				onCheckedChange: (t) => x(e, t),
				disabled: h || i.disabled,
				"aria-describedby": u,
				label: /* @__PURE__ */ s(a, { children: [t, r && /* @__PURE__ */ o("span", {
					id: u,
					className: "ui-choice-description text-text-secondary block text-xs",
					children: r
				})] })
			}, e);
		})
	});
}
//#endregion
export { l as CheckboxGroup };
