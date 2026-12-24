import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { InternalButton as n } from "./InternalButton.js";
import { useControlName as r } from "./useNamedControl.js";
import { InternalRadioPill as i } from "./RadioPill.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/ToggleGroup.tsx
function c({ label: i, options: c, value: l, onValueChange: u, density: d, className: f, ...p }) {
	t("ToggleGroup", f);
	let m = a(), h = r("ToggleGroup", i, p["aria-label"], p["aria-labelledby"]);
	return /* @__PURE__ */ s("div", {
		role: "group",
		"aria-labelledby": i ? m : h,
		...p,
		className: e("space-y-1.5", f),
		children: [i && /* @__PURE__ */ o("div", {
			id: m,
			className: "ui-field-label font-label text-xs font-medium",
			children: i
		}), /* @__PURE__ */ o("div", {
			className: e("flex flex-wrap", d === "compact" ? "ui-toggles-compact gap-1" : "gap-2"),
			children: c.map((e) => {
				let t = l.includes(e.value);
				return /* @__PURE__ */ o(n, {
					variant: "secondary",
					disabled: e.disabled,
					pressed: t,
					onClick: () => u(t ? l.filter((t) => t !== e.value) : [...l, e.value]),
					children: e.label
				}, e.value);
			})
		})]
	});
}
function l(e) {
	return t("TimeRangePicker", e.className), /* @__PURE__ */ o(i, {
		...e,
		component: "TimeRangePicker"
	});
}
//#endregion
export { l as TimeRangePicker, c as ToggleGroup };
