import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, isDevelopment as r, useClassNameWarning as i } from "../../lib/dev.js";
import { NavigateContext as a } from "../../providers/NavigateContext.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { PageRegistration as s } from "../../providers/PageRegistration.js";
import { UrlStateProvider as c } from "../../providers/UrlState.js";
import { BottomNav as l } from "./BottomNav.js";
import { CommandPalette as ee } from "./CommandPalette.js";
import { MobileDrawer as te } from "./MobileDrawer.js";
import { Sidebar as ne } from "./Sidebar.js";
import { TopBar as u } from "./TopBar.js";
import { use as d, useCallback as f, useEffect as re, useMemo as p, useRef as m, useState as h } from "react";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
//#region src/components/app-shell/AppShell.tsx
function v({ children: v, navSections: y, brand: b, accounts: x, bottomNavItems: ie = [], commandItems: ae, breadcrumbs: oe, initialAccountIndex: se, onAccountChange: S, onSignOut: C, signOutPath: w, signOutLabel: T, hideSettingsFooter: E, showResizeHandle: D, settingsPath: O, settingsLabel: k, onOpenSettings: A, showCommandPalette: j = !0, showCommandTrigger: M = !0, commandTriggerLabel: N, commandShortcut: P, sidebarHeaderActions: F, topBarActions: I, topBarNavItems: L, topBarNavLabel: R, currentPath: z, currentSearch: B, onNavigate: V, className: H, ref: U, ...W }) {
	i("AppShell", H), t("AppShell", "currentPath", z, "N6");
	let G = m(null), K = m(void 0), q = m(0), ce = f(() => (window.clearTimeout(K.current), q.current++, () => {
		q.current--;
	}), []), J = v == null;
	re(() => {
		if (!r() || q.current) return;
		let e = G.current, t = new MutationObserver(i);
		function i() {
			!J && !e.hasChildNodes() || (t.disconnect(), K.current = window.setTimeout(() => n(q.current > 0, "AppShell:page", "[ui/AppShell] Render a Page, TablePage or AuthCard in the outlet (P2). See RULEBOOK.md#p2."), 100));
		}
		return t.observe(e, { childList: !0 }), i(), () => {
			t.disconnect(), window.clearTimeout(K.current);
		};
	}, [z, J]);
	let [le, Y] = h(!1), X = p(() => y.flatMap((e) => e.items), [y]), Z = ae ?? X, Q = V ?? d(a), $ = /* @__PURE__ */ _("div", {
		ref: U,
		...W,
		className: e("ui-glass-shell bg-bg-primary flex h-svh overflow-hidden", H),
		children: [
			/* @__PURE__ */ g(o, {
				href: "#main-content",
				className: "skip-link",
				children: "Skip to content"
			}),
			/* @__PURE__ */ g(ne, {
				navSections: y,
				brand: b,
				accounts: x,
				initialAccountIndex: se,
				onAccountChange: S,
				onSignOut: C,
				signOutPath: w,
				signOutLabel: T,
				hideSettingsFooter: E,
				showResizeHandle: D,
				settingsPath: O,
				settingsLabel: k,
				onOpenSettings: A,
				currentPath: z,
				onNavigate: V,
				headerActions: F
			}),
			/* @__PURE__ */ _("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ g(u, {
					onMobileMenuToggle: () => Y(!0),
					breadcrumbs: oe,
					showCommandTrigger: j && M,
					commandTriggerLabel: N,
					commandShortcut: P,
					actions: I,
					navItems: L,
					navLabel: R,
					currentPath: z,
					onNavigate: V
				}), /* @__PURE__ */ g("main", {
					ref: G,
					id: "main-content",
					tabIndex: -1,
					className: "flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-6",
					children: /* @__PURE__ */ g(s, {
						value: r() ? ce : null,
						children: v
					})
				})]
			}),
			/* @__PURE__ */ g(l, {
				items: ie,
				currentPath: z,
				onNavigate: V
			}),
			/* @__PURE__ */ g(te, {
				open: le,
				onClose: () => Y(!1),
				items: X,
				topBarNavItems: L,
				topBarNavLabel: R,
				brand: b,
				currentPath: z,
				onNavigate: V,
				headerActions: F
			}),
			j && Z.length > 0 && /* @__PURE__ */ g(ee, {
				items: Z,
				shortcut: P,
				onNavigate: Q
			})
		]
	});
	return !Q || B === void 0 ? $ : /* @__PURE__ */ g(c, {
		search: B,
		setSearch: (e, t) => Q(z + e, t),
		children: $
	});
}
//#endregion
export { v as AppShell };
