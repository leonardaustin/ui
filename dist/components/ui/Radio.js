import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { FieldContext as r, describeField as i } from "./FieldContext.js";
import { useControllableState as a } from "../../hooks/useControllableState.js";
import { InternalFieldset as o } from "./Fieldset.js";
import { useContext as s, useId as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/ui/Radio.tsx
function d({ label: a, description: o, className: d, id: f, "aria-describedby": p, "aria-invalid": m, ref: h, ...g }) {
	t("Radio", d);
	let _ = c(), v = n(), y = s(r), b = f ?? y?.id ?? _, x = o ? `${b}-description` : void 0;
	return /* @__PURE__ */ u("label", {
		className: e("ui-choice flex items-start gap-2.5", d),
		"data-control-size": v,
		children: [/* @__PURE__ */ l("input", {
			...g,
			ref: h,
			id: b,
			type: "radio",
			"aria-invalid": m ?? (y?.invalid || void 0),
			"aria-describedby": i(p, y?.describedBy, x),
			className: "ui-native-choice"
		}), /* @__PURE__ */ u("span", {
			className: "text-text-primary text-xs",
			children: [/* @__PURE__ */ l("span", { children: a }), o && /* @__PURE__ */ l("span", {
				id: x,
				className: "text-text-secondary block text-xs",
				children: o
			})]
		})]
	});
}
function f({ name: e, id: n, options: r, value: i, defaultValue: s, onValueChange: u, required: f, disabled: p, ...m }) {
	t("Radio.Group", m.className);
	let h = c(), g = n ?? h, [_, v] = a({
		value: i,
		defaultValue: s,
		onChange: (e) => u?.(e)
	});
	return /* @__PURE__ */ l(o, {
		...m,
		id: g,
		disabled: p,
		children: r.map((t, n) => /* @__PURE__ */ l(d, {
			id: `${g}-${n}`,
			name: e ?? g,
			value: t.value,
			checked: _ === t.value,
			onChange: () => v(t.value),
			label: t.label,
			description: t.description,
			disabled: p || t.disabled,
			required: f
		}, t.value))
	});
}
var p = /*#__PURE__*/ Object.assign(d, { Group: f });
//#endregion
export { p as Radio };
