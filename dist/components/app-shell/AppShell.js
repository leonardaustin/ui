import { cn as e } from "../../lib/cn.js";
import { BottomNav as t } from "./BottomNav.js";
import { CommandPalette as n } from "./CommandPalette.js";
import { MobileDrawer as r } from "./MobileDrawer.js";
import { Sidebar as i } from "./Sidebar.js";
import { TopBar as a } from "./TopBar.js";
import { useMemo as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/app-shell/AppShell.tsx
function u({ children: u, navSections: d, brand: f, accounts: p, bottomNavItems: m = [], commandItems: h, breadcrumbs: g, initialAccountIndex: _, onAccountChange: v, onSignOut: y, signOutPath: b, signOutLabel: x, hideSettingsFooter: S, settingsPath: C, settingsLabel: w, onOpenSettings: T, showCommandPalette: E = !0, showCommandTrigger: D = !0, commandTriggerLabel: O, commandShortcut: k, sidebarHeaderActions: A, topBarActions: j, topBarNavItems: M, topBarNavLabel: N, currentPath: P, onNavigate: F, mainClassName: I, className: L, ref: R, ...z }) {
	let [B, V] = s(!1), H = o(() => d.flatMap((e) => e.items), [d]), U = h ?? H;
	return /* @__PURE__ */ l("div", {
		ref: R,
		...z,
		className: e("ui-glass-shell bg-bg-primary flex h-svh overflow-hidden", L),
		children: [
			/* @__PURE__ */ c("a", {
				href: "#main-content",
				className: "skip-link",
				children: "Skip to content"
			}),
			/* @__PURE__ */ c(i, {
				navSections: d,
				brand: f,
				accounts: p,
				initialAccountIndex: _,
				onAccountChange: v,
				onSignOut: y,
				signOutPath: b,
				signOutLabel: x,
				hideSettingsFooter: S,
				settingsPath: C,
				settingsLabel: w,
				onOpenSettings: T,
				currentPath: P,
				onNavigate: F,
				headerActions: A
			}),
			/* @__PURE__ */ l("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ c(a, {
					onMobileMenuToggle: () => V(!0),
					breadcrumbs: g,
					showCommandTrigger: E && D,
					commandTriggerLabel: O,
					commandShortcut: k,
					actions: j,
					navItems: M,
					navLabel: N,
					currentPath: P,
					onNavigate: F
				}), /* @__PURE__ */ c("main", {
					id: "main-content",
					className: e("flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-6", I),
					children: u
				})]
			}),
			/* @__PURE__ */ c(t, {
				items: m,
				currentPath: P,
				onNavigate: F
			}),
			/* @__PURE__ */ c(r, {
				open: B,
				onClose: () => V(!1),
				items: H,
				topBarNavItems: M,
				topBarNavLabel: N,
				brand: f,
				currentPath: P,
				onNavigate: F,
				headerActions: A
			}),
			E && U.length > 0 && /* @__PURE__ */ c(n, {
				items: U,
				shortcut: k,
				onNavigate: F
			})
		]
	});
}
//#endregion
export { u as AppShell };
