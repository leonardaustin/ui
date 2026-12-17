import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, isDevelopment as r, useClassNameWarning as i } from "../../lib/dev.js";
import { Anchor as a } from "../../providers/LinkProvider.js";
import { PageRegistration as o } from "../../providers/PageRegistration.js";
import { BottomNav as s } from "./BottomNav.js";
import { CommandPalette as c } from "./CommandPalette.js";
import { MobileDrawer as l } from "./MobileDrawer.js";
import { Sidebar as u } from "./Sidebar.js";
import { TopBar as d } from "./TopBar.js";
import { useCallback as f, useEffect as p, useMemo as m, useRef as h, useState as g } from "react";
import { jsx as _, jsxs as v } from "react/jsx-runtime";
//#region src/components/app-shell/AppShell.tsx
function y({ children: y, navSections: b, brand: x, accounts: S, bottomNavItems: C = [], commandItems: ee, breadcrumbs: te, initialAccountIndex: ne, onAccountChange: w, onSignOut: T, signOutPath: E, signOutLabel: D, hideSettingsFooter: O, settingsPath: k, settingsLabel: A, onOpenSettings: j, showCommandPalette: M = !0, showCommandTrigger: N = !0, commandTriggerLabel: P, commandShortcut: F, sidebarHeaderActions: I, topBarActions: L, topBarNavItems: R, topBarNavLabel: z, currentPath: B, onNavigate: V, className: H, ref: U, ...W }) {
	i("AppShell", H), t("AppShell", "currentPath", B, "N6");
	let G = h(null), K = h(void 0), q = h(0), J = f(() => (window.clearTimeout(K.current), q.current++, () => {
		q.current--;
	}), []), Y = y == null;
	p(() => {
		if (!r() || q.current) return;
		let e = G.current, t = new MutationObserver(i);
		function i() {
			!Y && !e.hasChildNodes() || (t.disconnect(), K.current = window.setTimeout(() => n(q.current > 0, "AppShell:page", "[ui/AppShell] Render a Page, TablePage or AuthCard in the outlet (P2). See RULEBOOK.md#p2."), 100));
		}
		return t.observe(e, { childList: !0 }), i(), () => {
			t.disconnect(), window.clearTimeout(K.current);
		};
	}, [B, Y]);
	let [X, Z] = g(!1), Q = m(() => b.flatMap((e) => e.items), [b]), $ = ee ?? Q;
	return /* @__PURE__ */ v("div", {
		ref: U,
		...W,
		className: e("ui-glass-shell bg-bg-primary flex h-svh overflow-hidden", H),
		children: [
			/* @__PURE__ */ _(a, {
				href: "#main-content",
				className: "skip-link",
				children: "Skip to content"
			}),
			/* @__PURE__ */ _(u, {
				navSections: b,
				brand: x,
				accounts: S,
				initialAccountIndex: ne,
				onAccountChange: w,
				onSignOut: T,
				signOutPath: E,
				signOutLabel: D,
				hideSettingsFooter: O,
				settingsPath: k,
				settingsLabel: A,
				onOpenSettings: j,
				currentPath: B,
				onNavigate: V,
				headerActions: I
			}),
			/* @__PURE__ */ v("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ _(d, {
					onMobileMenuToggle: () => Z(!0),
					breadcrumbs: te,
					showCommandTrigger: M && N,
					commandTriggerLabel: P,
					commandShortcut: F,
					actions: L,
					navItems: R,
					navLabel: z,
					currentPath: B,
					onNavigate: V
				}), /* @__PURE__ */ _("main", {
					ref: G,
					id: "main-content",
					tabIndex: -1,
					className: "flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-6",
					children: /* @__PURE__ */ _(o, {
						value: r() ? J : null,
						children: y
					})
				})]
			}),
			/* @__PURE__ */ _(s, {
				items: C,
				currentPath: B,
				onNavigate: V
			}),
			/* @__PURE__ */ _(l, {
				open: X,
				onClose: () => Z(!1),
				items: Q,
				topBarNavItems: R,
				topBarNavLabel: z,
				brand: x,
				currentPath: B,
				onNavigate: V,
				headerActions: I
			}),
			M && $.length > 0 && /* @__PURE__ */ _(c, {
				items: $,
				shortcut: F,
				onNavigate: V
			})
		]
	});
}
//#endregion
export { y as AppShell };
