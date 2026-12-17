import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { handleAppShellNavigate as n, isAppShellPathActive as r } from "./navigation.js";
import { Anchor as i } from "../../providers/LinkProvider.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/app-shell/BottomNav.tsx
function s({ items: s, currentPath: c, onNavigate: l, className: u, ref: d, ...f }) {
	return t("BottomNav", u), s.length === 0 ? null : /* @__PURE__ */ a("nav", {
		ref: d,
		...f,
		className: e("ui-glass ui-glass-chrome bg-bg-secondary border-border font-navigation fixed right-0 bottom-0 left-0 z-30 border-t md:hidden", u),
		style: { height: "var(--bottomnav-height)" },
		children: /* @__PURE__ */ a("ul", {
			className: "flex h-full items-center justify-around",
			children: s.map((t) => {
				let s = r(t, c);
				return /* @__PURE__ */ a("li", { children: /* @__PURE__ */ o(i, {
					href: t.path,
					onClick: (e) => n(e, t.path, l),
					"aria-current": s ? "page" : void 0,
					"aria-label": t.shortLabel && t.shortLabel !== t.label ? `${t.shortLabel}, ${t.label}` : void 0,
					className: e("font-navigation flex h-full w-14 flex-col items-center justify-center gap-0.5", "cursor-pointer transition-colors duration-[100ms]", s ? "text-accent-fg" : "text-text-tertiary"),
					children: [/* @__PURE__ */ a(t.icon, {
						className: "h-5 w-5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ a("span", {
						className: "text-2xs",
						children: t.shortLabel ?? t.label
					})]
				}) }, t.path);
			})
		})
	});
}
//#endregion
export { s as BottomNav };
