import { dangerLink as e } from "./ActionGroup.js";
import { checkTone as t } from "../../lib/actions.js";
import { useDangerAction as n } from "../../lib/useDangerAction.js";
import { ButtonBase as r } from "./Button.js";
import { DropdownMenu as i } from "./DropdownMenu.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { Ellipsis as c } from "lucide-react";
//#region src/components/ui/ActionMenu.tsx
function l({ actions: l, name: u, items: d = [], triggerLabel: f }) {
	let p = f ? "MessageList" : u === void 0 ? "BulkBar" : "ResourceTable", m = n(p), h = f ?? (u === void 0 ? "More selection actions" : `More actions for ${u}`);
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(i, {
		trigger: /* @__PURE__ */ o(r, {
			variant: p === "BulkBar" ? "icon" : "ghost",
			size: "xs",
			icon: c,
			"aria-label": h,
			title: h
		}),
		items: d.concat(l.map((n) => {
			let r = {
				label: u === void 0 ? n.label : `${n.label} for ${u}`,
				disabled: n.disabled || n.loading,
				icon: n.icon && /* @__PURE__ */ o(n.icon, {
					"aria-hidden": "true",
					className: "h-3.5 w-3.5"
				})
			};
			if ("onClick" in n) return {
				...n,
				...r
			};
			if (n.tone === "danger") {
				let i = { href: n.href };
				return {
					...r,
					[e]: !0,
					disabled: r.disabled || !t(p, n, "link"),
					onClick: () => m.activate(n, () => {}, i)
				};
			}
			return {
				...n,
				...r
			};
		}))
	}), m.dialog] });
}
//#endregion
export { l as ActionMenu };
