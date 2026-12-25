import { cn as e } from "../../lib/cn.js";
import { SurfaceContext as t } from "../../providers/SurfaceContext.js";
import { isContentOnly as n, opensInPlace as r } from "./navContent.js";
import { isAppShellPathActive as i } from "./navigation.js";
import { useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { ChevronDown as c } from "lucide-react";
//#region src/components/app-shell/NavSection.tsx
function l({ section: l, currentPath: u, rail: d, mobile: f, plainHeading: p, onFollowLink: m, children: h }) {
	let g = () => l.items.some((e) => i(e, u)), [_, v] = a(() => !!l.defaultCollapsed && !g()), [y, b] = a(u);
	y !== u && (b(u), l.defaultCollapsed && _ && g() && v(!1));
	function x(e) {
		let t = e.target.closest("a[href]");
		t && e.currentTarget.contains(t) && r(e, t) && m?.();
	}
	if (d && n(l)) return null;
	let S = _ && !p, C = e("text-2xs-f text-text-tertiary font-label flex w-full items-center gap-1 px-2 text-left font-semibold tracking-wider uppercase", f && "h-10"), w = {
		paddingTop: "0.35em",
		paddingBottom: "0.35em"
	};
	return /* @__PURE__ */ s("div", {
		className: l.defaultCollapsed ? "mb-1" : "mb-4",
		children: [
			!d && p && /* @__PURE__ */ o("div", {
				className: C,
				style: w,
				children: l.title
			}),
			!d && !p && /* @__PURE__ */ s("button", {
				type: "button",
				"aria-expanded": !_,
				onClick: () => v(!_),
				className: e(C, "hover:text-text-secondary cursor-pointer"),
				style: w,
				children: [/* @__PURE__ */ o("span", {
					className: "min-w-0 flex-1",
					children: l.title
				}), /* @__PURE__ */ o(c, { className: e("h-3 w-3 shrink-0 transition-transform", _ && "-rotate-90") })]
			}),
			(!S || d) && h,
			!S && !d && l.content && /* @__PURE__ */ o("div", {
				className: "ui-nav-content",
				onClick: x,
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
