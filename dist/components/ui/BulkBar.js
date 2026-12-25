import { useBelowBreakpoint as e } from "../../hooks/useBelowBreakpoint.js";
import { InternalButton as t } from "./InternalButton.js";
import { ActionButton as n, ActionButtons as r } from "./ActionButton.js";
import { ActionMenu as i } from "./ActionMenu.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { X as c } from "lucide-react";
//#region src/components/ui/BulkBar.tsx
function l({ count: l, actions: u, onClear: d }) {
	let f = e("sm") && l > 0, p = f ? u.filter((e) => e.icon).slice(0, 3) : [], m = u.filter((e) => !p.includes(e));
	return /* @__PURE__ */ s("div", {
		className: l ? f ? "ui-bulk-compact flex items-center text-xs" : "flex flex-wrap items-center gap-2 py-2 text-xs" : "sr-only",
		children: [
			f && /* @__PURE__ */ o(t, {
				variant: "icon",
				icon: c,
				onClick: d,
				children: "Clear selection"
			}),
			/* @__PURE__ */ o("span", {
				role: "status",
				className: "whitespace-nowrap",
				children: l ? `${l} selected` : null
			}),
			f ? /* @__PURE__ */ s(a, { children: [p.map((e) => /* @__PURE__ */ o(n, {
				action: e,
				variant: "icon",
				collapseLabel: !0
			}, e.label)), m.length > 0 && /* @__PURE__ */ o(i, { actions: m })] }) : !!l && /* @__PURE__ */ o(r, { actions: u })
		]
	});
}
//#endregion
export { l as BulkBar };
