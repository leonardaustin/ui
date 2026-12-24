import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, isDevelopment as ee, useClassNameWarning as r } from "../../lib/dev.js";
import { CurrentPage as te, PageRegistration as ne } from "../../providers/PageRegistration.js";
import { UrlStateProvider as re } from "../../providers/UrlState.js";
import { FocusRestore as ie } from "../../providers/FocusRestore.js";
import { NavigateContext as ae } from "../../providers/NavigateContext.js";
import { Anchor as oe } from "../../providers/LinkProvider.js";
import { BottomNav as i } from "./BottomNav.js";
import { CommandPalette as a } from "./CommandPalette.js";
import { InternalMobileDrawer as o } from "./MobileDrawer.js";
import { Sidebar as se } from "./Sidebar.js";
import { TopBar as s } from "./TopBar.js";
import { use as ce, useCallback as c, useEffect as le, useMemo as l, useRef as u, useState as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
//#region src/components/app-shell/AppShell.tsx
function m({ children: m, navSections: h, brand: g, accounts: _, accountLinks: v, showAccountColorMode: y, bottomNavItems: b = [], commandItems: x, breadcrumbs: S, documentTitle: C, initialAccountIndex: ue, onAccountChange: de, onSignOut: w, signOutPath: fe, signOutLabel: pe, hideSettingsFooter: me, showResizeHandle: he, showSidebar: T = !0, settingsPath: ge, settingsLabel: _e, onOpenSettings: ve, showCommandPalette: E = !0, showCommandTrigger: D = !0, commandTriggerLabel: O, commandPlaceholder: k, commandShortcut: A, sidebarHeaderActions: j, topBarActions: M, topBarNavItems: N, topBarNavLabel: P, currentPath: F, currentSearch: I, restoreFocus: ye = !0, onNavigate: L, className: R, ref: be, ...xe }) {
	r("AppShell", R), t("AppShell", "currentPath", F, "N6"), n(T || !h.length && !_?.length && !v?.length && !w, "AppShell:hiddenSidebar", "[ui/AppShell] showSidebar={false} hides navSections, accounts, accountLinks, onSignOut and the settings footer on desktop.");
	let z = u(null), B = u(void 0), V = u(/* @__PURE__ */ new Map()), [H, Se] = d(), U = c((e, t) => {
		t === null ? V.current.delete(e) : (window.clearTimeout(B.current), V.current.set(e, t)), Se([...V.current.values()].findLast(Boolean));
	}, []), W = !!H, Ce = l(() => ({
		register: U,
		hasPage: W,
		currentPath: F,
		breadcrumbs: S !== !1
	}), [
		U,
		W,
		S,
		F
	]), G = m == null;
	le(() => {
		if (!ee() || V.current.size) return;
		let e = z.current, t = new MutationObserver(r);
		function r() {
			!G && !e.hasChildNodes() || (t.disconnect(), B.current = window.setTimeout(() => n(V.current.size > 0, "AppShell:page", "[ui/AppShell] Render a Page, TablePage or AuthCard in the outlet (P2). See RULEBOOK.md#p2."), 100));
		}
		return t.observe(e, { childList: !0 }), r(), () => {
			t.disconnect(), window.clearTimeout(B.current);
		};
	}, [F, G]);
	let [we, K] = d(!1), [Te, q] = d(F);
	Te !== F && (q(F), K(!1));
	let J = l(() => h.flatMap((e) => e.items), [h]), Y = l(() => {
		if (x) return x;
		let e = new Set(J.map((e) => e.path)), t = v?.filter((t) => !e.has(t.path)) ?? [];
		return [...J, ...t];
	}, [
		x,
		J,
		v
	]), X = E && Y.length > 0, Z = ce(ae), Q = L ?? Z?.navigate, Ee = c((e, t) => Q?.(F + e, t), [Q, F]), $ = /* @__PURE__ */ p("div", {
		ref: be,
		...xe,
		className: e("ui-glass-shell bg-bg-primary flex h-svh overflow-hidden pt-[var(--titlebar-height,0px)]", !T && "ui-shell-no-sidebar", R),
		children: [
			H && /* @__PURE__ */ f("title", { children: C ? C(H.title) : `${H.title} · ${g.name}` }),
			/* @__PURE__ */ f(oe, {
				href: "#main-content",
				className: "skip-link",
				children: "Skip to content"
			}),
			T && /* @__PURE__ */ f(se, {
				navSections: h,
				brand: g,
				accounts: _,
				accountLinks: v,
				showAccountColorMode: y,
				initialAccountIndex: ue,
				onAccountChange: de,
				onSignOut: w,
				signOutPath: fe,
				signOutLabel: pe,
				hideSettingsFooter: me,
				showResizeHandle: he,
				settingsPath: ge,
				settingsLabel: _e,
				onOpenSettings: ve,
				currentPath: F,
				onNavigate: L,
				headerActions: j
			}),
			/* @__PURE__ */ p("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ f(te, {
					value: H,
					children: /* @__PURE__ */ f(s, {
						brand: g,
						showSidebar: T,
						onMobileMenuToggle: () => K(!0),
						breadcrumbs: S,
						showCommandTrigger: X && D,
						commandTriggerLabel: O,
						commandShortcut: A,
						actions: M,
						navItems: N,
						navLabel: P,
						currentPath: F,
						onNavigate: L
					})
				}), /* @__PURE__ */ f("main", {
					ref: z,
					id: "main-content",
					tabIndex: -1,
					className: "flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-6",
					children: /* @__PURE__ */ p(ne, {
						value: Ce,
						children: [ye && /* @__PURE__ */ f(ie, {}), m]
					})
				})]
			}),
			/* @__PURE__ */ f(i, {
				items: b,
				currentPath: F,
				onNavigate: L
			}),
			/* @__PURE__ */ f(o, {
				showSidebar: T,
				sections: h.some((e) => e.defaultCollapsed || e.content) ? h : void 0,
				open: we,
				onClose: () => K(!1),
				items: J,
				accountLinks: v,
				showAccountColorMode: y,
				topBarNavItems: N,
				topBarNavLabel: P,
				brand: g,
				currentPath: F,
				onNavigate: L,
				headerActions: j
			}),
			X && /* @__PURE__ */ f(a, {
				items: Y,
				shortcut: A,
				placeholder: k,
				onNavigate: L ?? Z?.open
			})
		]
	});
	return !Q || I === void 0 ? $ : /* @__PURE__ */ f(re, {
		search: I,
		setSearch: Ee,
		children: $
	});
}
//#endregion
export { m as AppShell };
