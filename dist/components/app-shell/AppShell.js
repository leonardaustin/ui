import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, isDevelopment as ee, useClassNameWarning as r } from "../../lib/dev.js";
import { CurrentPage as te, PageRegistration as i } from "../../providers/PageRegistration.js";
import { UrlStateProvider as ne } from "../../providers/UrlState.js";
import { FocusRestore as re } from "../../providers/FocusRestore.js";
import { NavigateContext as ie } from "../../providers/NavigateContext.js";
import { Anchor as ae } from "../../providers/LinkProvider.js";
import { BottomNav as a } from "./BottomNav.js";
import { CommandPalette as o } from "./CommandPalette.js";
import { InternalMobileDrawer as s } from "./MobileDrawer.js";
import { Sidebar as c } from "./Sidebar.js";
import { TopBar as oe } from "./TopBar.js";
import { use as l, useCallback as u, useEffect as se, useMemo as d, useRef as f, useState as p } from "react";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
//#region src/components/app-shell/AppShell.tsx
function g({ children: g, navSections: _, brand: v, accounts: y, accountLinks: b, showAccountColorMode: x, bottomNavItems: ce = [], commandItems: S, breadcrumbs: C, documentTitle: w, initialAccountIndex: le, onAccountChange: ue, onSignOut: T, signOutPath: de, signOutLabel: fe, hideSettingsFooter: pe, showResizeHandle: me, showSidebar: E = !0, settingsPath: he, settingsLabel: ge, onOpenSettings: _e, showThemeControls: ve = !0, showCommandPalette: ye = !0, showCommandTrigger: D = !0, commandTriggerLabel: O, commandPlaceholder: k, commandShortcut: A, sidebarHeaderActions: j, topBarActions: M, topBarNavItems: N, topBarNavLabel: P, currentPath: F, currentSearch: I, restoreFocus: be = !0, onNavigate: L, className: R, ref: xe, ...Se }) {
	r("AppShell", R), t("AppShell", "currentPath", F, "N6"), n(E || !_.length && !y?.length && !b?.length && !T, "AppShell:hiddenSidebar", "[ui/AppShell] showSidebar={false} hides navSections, accounts, accountLinks, onSignOut and the settings footer on desktop.");
	let z = f(null), B = f(void 0), V = f(/* @__PURE__ */ new Map()), [H, Ce] = p(), U = u((e, t) => {
		t === null ? V.current.delete(e) : (window.clearTimeout(B.current), V.current.set(e, t)), Ce([...V.current.values()].findLast(Boolean));
	}, []), we = l(i) !== null, W = !!H, Te = d(() => ({
		register: U,
		hasPage: W,
		currentPath: F,
		breadcrumbs: C !== !1
	}), [
		U,
		W,
		C,
		F
	]), G = g == null;
	se(() => {
		if (!ee() || V.current.size) return;
		let e = z.current, t = new MutationObserver(r);
		function r() {
			!G && !e.hasChildNodes() || (t.disconnect(), B.current = window.setTimeout(() => n(V.current.size > 0, "AppShell:page", "[ui/AppShell] Render a Page, TablePage or AuthCard in the outlet (P2). See RULEBOOK.md#p2."), 100));
		}
		return t.observe(e, { childList: !0 }), r(), () => {
			t.disconnect(), window.clearTimeout(B.current);
		};
	}, [F, G]);
	let [Ee, K] = p(!1), [q, De] = p(F);
	q !== F && (De(F), K(!1));
	let J = d(() => _.flatMap((e) => e.items), [_]), Y = d(() => {
		if (S) return S;
		let e = new Set(J.map((e) => e.path)), t = b?.filter((t) => !e.has(t.path)) ?? [];
		return [...J, ...t];
	}, [
		S,
		J,
		b
	]), X = ye && Y.length > 0, Z = l(ie), Q = L ?? Z?.navigate, Oe = u((e, t) => Q?.(F + e, t), [Q, F]), $ = /* @__PURE__ */ h("div", {
		ref: xe,
		...Se,
		className: e("ui-app-shell ui-glass-shell bg-bg-primary flex h-svh overflow-hidden pt-[var(--titlebar-height,0px)]", !E && "ui-shell-no-sidebar", R),
		children: [
			H && /* @__PURE__ */ m("title", { children: w ? w(H.title) : `${H.title} · ${v.name}` }),
			/* @__PURE__ */ m(ae, {
				href: "#main-content",
				className: "skip-link",
				children: "Skip to content"
			}),
			E && /* @__PURE__ */ m(c, {
				navSections: _,
				brand: v,
				accounts: y,
				accountLinks: b,
				showAccountColorMode: x,
				initialAccountIndex: le,
				onAccountChange: ue,
				onSignOut: T,
				signOutPath: de,
				signOutLabel: fe,
				hideSettingsFooter: pe,
				showResizeHandle: me,
				settingsPath: he,
				settingsLabel: ge,
				onOpenSettings: _e,
				currentPath: F,
				onNavigate: L,
				headerActions: j
			}),
			/* @__PURE__ */ h("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ m(te, {
					value: H,
					children: /* @__PURE__ */ m(oe, {
						brand: v,
						showSidebar: E,
						showThemeControls: ve,
						onMobileMenuToggle: () => K(!0),
						breadcrumbs: C,
						showCommandTrigger: X && D,
						commandTriggerLabel: O,
						commandShortcut: A,
						actions: M,
						navItems: N,
						navLabel: P,
						currentPath: F,
						onNavigate: L
					})
				}), /* @__PURE__ */ m("main", {
					ref: z,
					id: "main-content",
					tabIndex: -1,
					className: "flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-6",
					children: /* @__PURE__ */ h(i, {
						value: Te,
						children: [be && !we && /* @__PURE__ */ m(re, {}), g]
					})
				})]
			}),
			/* @__PURE__ */ m(a, {
				items: ce,
				currentPath: F,
				onNavigate: L
			}),
			/* @__PURE__ */ m(s, {
				showSidebar: E,
				sections: _.some((e) => e.defaultCollapsed || e.content) ? _ : void 0,
				open: Ee,
				onClose: () => K(!1),
				items: J,
				accountLinks: b,
				showAccountColorMode: x,
				topBarNavItems: N,
				topBarNavLabel: P,
				brand: v,
				currentPath: F,
				onNavigate: L,
				headerActions: j
			}),
			X && /* @__PURE__ */ m(o, {
				items: Y,
				shortcut: A,
				placeholder: k,
				onNavigate: L ?? Z?.open
			})
		]
	});
	return !Q || I === void 0 ? $ : /* @__PURE__ */ m(ne, {
		search: I,
		setSearch: Oe,
		children: $
	});
}
//#endregion
export { g as AppShell };
