import { cn as e } from "../../lib/cn.js";
import { SurfaceContext as t } from "../../providers/SurfaceContext.js";
import { isContentOnly as n, opensInPlace as r } from "./navContent.js";
import { isAppShellPathActive as i } from "./navigation.js";
import { useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { ChevronDown as c } from "lucide-react";
//#region src/components/app-shell/NavSection.tsx
function l({ section: l, currentPath: u, rail: d, mobile: f, onFollowLink: p, children: m }) {
	let h = () => l.items.some((e) => i(e, u)), [g, _] = a(() => !!l.defaultCollapsed && !h()), [v, y] = a(u);
	v !== u && (y(u), l.defaultCollapsed && g && h() && _(!1));
	function b(e) {
		let t = e.target.closest("a[href]");
		t && e.currentTarget.contains(t) && r(e, t) && p?.();
	}
	return d && n(l) ? null : /* @__PURE__ */ s("div", {
		className: l.defaultCollapsed ? "mb-1" : "mb-4",
		children: [
			!d && /* @__PURE__ */ s("button", {
				type: "button",
				"aria-expanded": !g,
				onClick: () => _(!g),
				className: e("text-2xs-f text-text-tertiary hover:text-text-secondary font-label flex w-full cursor-pointer items-center gap-1 px-2 text-left font-semibold tracking-wider uppercase", f && "h-10"),
				style: {
					paddingTop: "0.35em",
					paddingBottom: "0.35em"
				},
				children: [/* @__PURE__ */ o("span", {
					className: "min-w-0 flex-1",
					children: l.title
				}), /* @__PURE__ */ o(c, { className: e("h-3 w-3 shrink-0 transition-transform", g && "-rotate-90") })]
			}),
			(!g || d) && m,
			!g && !d && l.content && /* @__PURE__ */ o("div", {
				className: "ui-nav-content",
				onClick: b,
				children: /* @__PURE__ */ o(t, {
					value: "nav",
					children: l.content
				})
			})
		]
	});
}
//#endregion
export { l as NavSection };
