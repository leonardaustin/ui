import { cn as e } from "../../lib/cn.js";
import { isAppShellPathActive as t } from "./navigation.js";
import { useState as n } from "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { ChevronDown as a } from "lucide-react";
//#region src/components/app-shell/NavSection.tsx
function o({ section: o, currentPath: s, rail: c, mobile: l, children: u }) {
	let d = () => o.items.some((e) => t(e, s)), [f, p] = n(() => !!o.defaultCollapsed && !d()), [m, h] = n(s);
	return m !== s && (h(s), o.defaultCollapsed && f && d() && p(!1)), /* @__PURE__ */ i("div", {
		className: o.defaultCollapsed ? "mb-1" : "mb-4",
		children: [!c && /* @__PURE__ */ i("button", {
			type: "button",
			"aria-expanded": !f,
			onClick: () => p(!f),
			className: e("text-2xs-f text-text-tertiary hover:text-text-secondary font-label flex w-full cursor-pointer items-center gap-1 px-2 text-left font-semibold tracking-wider uppercase", l && "h-10"),
			style: {
				paddingTop: "0.35em",
				paddingBottom: "0.35em"
			},
			children: [/* @__PURE__ */ r("span", {
				className: "min-w-0 flex-1",
				children: o.title
			}), /* @__PURE__ */ r(a, { className: e("h-3 w-3 shrink-0 transition-transform", f && "-rotate-90") })]
		}), (!f || c) && u]
	});
}
//#endregion
export { o as NavSection };
