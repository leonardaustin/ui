import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, isDevelopment as r, useClassNameWarning as i } from "../../lib/dev.js";
import { CurrentPage as ee, PageRegistration as te } from "../../providers/PageRegistration.js";
import { UrlStateProvider as a } from "../../providers/UrlState.js";
import { FocusRestore as o } from "../../providers/FocusRestore.js";
import { NavigateContext as ne } from "../../providers/NavigateContext.js";
import { Anchor as re } from "../../providers/LinkProvider.js";
import { BottomNav as s } from "./BottomNav.js";
import { CommandPalette as c } from "./CommandPalette.js";
import { InternalMobileDrawer as ie } from "./MobileDrawer.js";
import { Sidebar as ae } from "./Sidebar.js";
import { TopBar as oe } from "./TopBar.js";
import { use as se, useCallback as l, useEffect as ce, useMemo as u, useRef as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/app-shell/AppShell.tsx
function h({ children: h, navSections: g, brand: _, accounts: v, bottomNavItems: y = [], commandItems: b, breadcrumbs: x, documentTitle: S, initialAccountIndex: le, onAccountChange: ue, onSignOut: C, signOutPath: de, signOutLabel: fe, hideSettingsFooter: pe, showResizeHandle: me, showSidebar: w = !0, settingsPath: he, settingsLabel: T, onOpenSettings: E, showCommandPalette: D = !0, showCommandTrigger: O = !0, commandTriggerLabel: k, commandShortcut: A, sidebarHeaderActions: j, topBarActions: M, topBarNavItems: N, topBarNavLabel: P, currentPath: F, currentSearch: I, restoreFocus: L = !0, onNavigate: R, className: z, ref: ge, ..._e }) {
	i("AppShell", z), t("AppShell", "currentPath", F, "N6"), n(w || !g.length && !v?.length && !C, "AppShell:hiddenSidebar", "[ui/AppShell] showSidebar={false} hides navSections, accounts, onSignOut and the settings footer on desktop.");
	let B = d(null), V = d(void 0), H = d(/* @__PURE__ */ new Map()), [U, ve] = f(), W = l((e, t) => {
		t === null ? H.current.delete(e) : (window.clearTimeout(V.current), H.current.set(e, t)), ve([...H.current.values()].findLast(Boolean));
	}, []), G = !!U, ye = u(() => ({
		register: W,
		hasPage: G,
		currentPath: F,
		breadcrumbs: x !== !1
	}), [
		W,
		G,
		x,
		F
	]), K = h == null;
	ce(() => {
		if (!r() || H.current.size) return;
		let e = B.current, t = new MutationObserver(i);
		function i() {
			!K && !e.hasChildNodes() || (t.disconnect(), V.current = window.setTimeout(() => n(H.current.size > 0, "AppShell:page", "[ui/AppShell] Render a Page, TablePage or AuthCard in the outlet (P2). See RULEBOOK.md#p2."), 100));
		}
		return t.observe(e, { childList: !0 }), i(), () => {
			t.disconnect(), window.clearTimeout(V.current);
		};
	}, [F, K]);
	let [q, J] = f(!1), Y = u(() => g.flatMap((e) => e.items), [g]), X = b ?? Y, Z = D && X.length > 0, Q = R ?? se(ne), be = l((e, t) => Q?.(F + e, t), [Q, F]), $ = /* @__PURE__ */ m("div", {
		ref: ge,
		..._e,
		className: e("ui-glass-shell bg-bg-primary flex h-svh overflow-hidden pt-[var(--titlebar-height,0px)]", !w && "ui-shell-no-sidebar", z),
		children: [
			U && /* @__PURE__ */ p("title", { children: S ? S(U.title) : `${U.title} · ${_.name}` }),
			/* @__PURE__ */ p(re, {
				href: "#main-content",
				className: "skip-link",
				children: "Skip to content"
			}),
			w && /* @__PURE__ */ p(ae, {
				navSections: g,
				brand: _,
				accounts: v,
				initialAccountIndex: le,
				onAccountChange: ue,
				onSignOut: C,
				signOutPath: de,
				signOutLabel: fe,
				hideSettingsFooter: pe,
				showResizeHandle: me,
				settingsPath: he,
				settingsLabel: T,
				onOpenSettings: E,
				currentPath: F,
				onNavigate: R,
				headerActions: j
			}),
			/* @__PURE__ */ m("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ p(ee, {
					value: U,
					children: /* @__PURE__ */ p(oe, {
						brand: _,
						showSidebar: w,
						onMobileMenuToggle: () => J(!0),
						breadcrumbs: x,
						showCommandTrigger: Z && O,
						commandTriggerLabel: k,
						commandShortcut: A,
						actions: M,
						navItems: N,
						navLabel: P,
						currentPath: F,
						onNavigate: R
					})
				}), /* @__PURE__ */ p("main", {
					ref: B,
					id: "main-content",
					tabIndex: -1,
					className: "flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-6",
					children: /* @__PURE__ */ m(te, {
						value: ye,
						children: [L && /* @__PURE__ */ p(o, {}), h]
					})
				})]
			}),
			/* @__PURE__ */ p(s, {
				items: y,
				currentPath: F,
				onNavigate: R
			}),
			/* @__PURE__ */ p(ie, {
				showSidebar: w,
				sections: g.some((e) => e.defaultCollapsed || e.content) ? g : void 0,
				open: q,
				onClose: () => J(!1),
				items: Y,
				topBarNavItems: N,
				topBarNavLabel: P,
				brand: _,
				currentPath: F,
				onNavigate: R,
				headerActions: j
			}),
			Z && /* @__PURE__ */ p(c, {
				items: X,
				shortcut: A,
				onNavigate: Q
			})
		]
	});
	return !Q || I === void 0 ? $ : /* @__PURE__ */ p(a, {
		search: I,
		setSearch: be,
		children: $
	});
}
//#endregion
export { h as AppShell };
