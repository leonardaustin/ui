import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { SettingLabelContext as n } from "./useNamedControl.js";
import { useId as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/SettingRow.tsx
function o({ label: o, description: s, action: c, className: l, ref: u, ...d }) {
	t("SettingRow", l);
	let f = r();
	return /* @__PURE__ */ a("div", {
		ref: u,
		...d,
		className: e("border-border flex items-center justify-between border-b py-3", l),
		children: [/* @__PURE__ */ a("div", {
			className: "min-w-0 flex-1 pr-4",
			children: [/* @__PURE__ */ i("p", {
				id: f,
				className: "text-text-primary font-label text-xs font-medium",
				children: o
			}), s && /* @__PURE__ */ i("p", {
				className: "text-2xs text-text-tertiary font-label mt-0.5",
				children: s
			})]
		}), /* @__PURE__ */ i("div", {
			className: "shrink-0",
			children: /* @__PURE__ */ i(n, {
				value: f,
				children: c
			})
		})]
	});
}
//#endregion
export { o as SettingRow };
