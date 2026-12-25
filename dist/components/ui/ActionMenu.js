import { dangerLink as e } from "./ActionGroup.js";
import { actionLabel as t, checkTone as n } from "../../lib/actions.js";
import { useDangerAction as r } from "../../lib/useDangerAction.js";
import { ButtonBase as i } from "./Button.js";
import { DropdownMenu as a } from "./DropdownMenu.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { Ellipsis as l } from "lucide-react";
//#region src/components/ui/ActionMenu.tsx
function u({ actions: u, name: d, items: f = [], triggerLabel: p }) {
	let m = p ? "MessageList" : d === void 0 ? "BulkBar" : "ResourceTable", h = r(m), g = p ?? (d === void 0 ? "More selection actions" : `More actions for ${d}`);
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s(a, {
		trigger: /* @__PURE__ */ s(i, {
			variant: m === "BulkBar" ? "icon" : "ghost",
			size: "xs",
			icon: l,
			"aria-label": g,
			title: g
		}),
		items: f.concat(u.map((r) => {
			let i = {
				label: d === void 0 ? t(r) : `${t(r)} for ${d}`,
				disabled: r.disabled || r.loading,
				disabledReason: r.disabledReason,
				icon: r.icon && /* @__PURE__ */ s(r.icon, {
					"aria-hidden": "true",
					className: "h-3.5 w-3.5"
				})
			};
			if ("onClick" in r) return {
				...r,
				...i
			};
			if (r.tone === "danger") {
				let t = { href: r.href };
				return {
					...i,
					[e]: !0,
					disabled: i.disabled || !n(m, r, "link"),
					onClick: () => h.activate(r, () => {}, t)
				};
			}
			return {
				...r,
				...i
			};
		}))
	}), h.dialog] });
}
//#endregion
export { u as ActionMenu };
