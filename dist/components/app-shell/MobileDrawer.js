import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useFocusTrap as n } from "../../hooks/useFocusTrap.js";
import { drawerVisibilityClass as r, handleAppShellNavigate as i, isAppShellPathActive as a } from "./navigation.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { OverlayContext as s, useBodyScrollLock as c, useOverlayEscape as l } from "../../hooks/useOverlayStack.js";
import { mergeRefs as u } from "../../lib/mergeRefs.js";
import { PortalContainerContext as d, usePortalContainerRef as f } from "../../hooks/usePortalContainer.js";
import { NavSection as p } from "./NavSection.js";
import { Fragment as m, useEffect as h, useEffectEvent as g, useMemo as _, useRef as v } from "react";
import { Fragment as y, jsx as b, jsxs as x } from "react/jsx-runtime";
import { X as S } from "lucide-react";
//#region src/components/app-shell/MobileDrawer.tsx
function C({ brand: e }) {
	let t = e.icon;
	return e.logo ? /* @__PURE__ */ b(y, { children: e.logo }) : /* @__PURE__ */ x("div", {
		className: "flex items-center gap-2",
		children: [t && /* @__PURE__ */ b(t, { className: "text-accent h-4.5 w-4.5" }), /* @__PURE__ */ b("span", {
			className: "text-text-primary text-sm font-semibold",
			children: e.name
		})]
	});
}
function w(e) {
	return /* @__PURE__ */ b(T, { ...e });
}
function T({ showSidebar: y = !0, sections: w, open: T, onClose: E, items: D, topBarNavItems: O = [], topBarNavLabel: k = "Primary", brand: A, currentPath: j, onNavigate: M, headerActions: N, className: P, ref: F, ...I }) {
	t("MobileDrawer", P);
	let L = v(null), [R, z] = f(L), B = _(() => u(z, F), [z, F]);
	n(L, T);
	let V = l(T, () => E(), L);
	c(T, L);
	let H = O.length > 0, U = r(H, y), W = U === "lg:hidden" ? 64 : 48, G = g((e) => {
		e.matches && E();
	});
	if (h(() => {
		let e = L.current?.ownerDocument.defaultView?.matchMedia(`(width >= ${W}rem)`);
		if (!T || !e) return;
		let t = (e) => G(e);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [T, W]), !T) return null;
	let K = (t) => /* @__PURE__ */ b("ul", {
		className: "space-y-0.5",
		children: t.map((t) => {
			let n = a(t, j);
			return /* @__PURE__ */ b("li", { children: /* @__PURE__ */ x(o, {
				href: t.path,
				onClick: (e) => i(e, t.path, M, E),
				"aria-current": n ? "page" : void 0,
				className: e("ui-sidebar-link flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", n ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
				children: [
					/* @__PURE__ */ b(t.icon, { className: "h-4 w-4" }),
					/* @__PURE__ */ b("span", {
						className: "min-w-0 flex-1 text-sm",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ b("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}) }, t.path);
		})
	});
	return /* @__PURE__ */ b(s.Provider, {
		value: V,
		children: /* @__PURE__ */ b(d.Provider, {
			value: R,
			children: /* @__PURE__ */ x("div", {
				className: e("fixed inset-0 z-40", U),
				children: [/* @__PURE__ */ b("div", {
					className: "bg-bg-overlay fixed inset-0",
					onClick: E
				}), /* @__PURE__ */ x("div", {
					...I,
					ref: B,
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Navigation",
					className: e(H ? "ui-drawer-lg" : "ui-drawer-md", "ui-glass ui-glass-chrome bg-bg-sidebar border-border animate-slide-in-left fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r", P),
					children: [
						/* @__PURE__ */ x("div", {
							className: "border-border flex h-11 items-center justify-between border-b px-4",
							children: [/* @__PURE__ */ b(C, { brand: A }), /* @__PURE__ */ b("button", {
								type: "button",
								onClick: E,
								className: "text-text-tertiary hover:text-text-primary flex h-7 w-7 cursor-pointer items-center justify-center rounded",
								"aria-label": "Close menu",
								children: /* @__PURE__ */ b(S, { className: "h-4 w-4" })
							})]
						}),
						N && /* @__PURE__ */ b("div", {
							className: "border-border border-b px-4 py-2",
							children: N
						}),
						/* @__PURE__ */ x("nav", {
							className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2",
							children: [H && /* @__PURE__ */ x("div", {
								className: "border-border mb-2 border-b pb-2",
								children: [/* @__PURE__ */ b("div", {
									className: "text-text-tertiary px-3 py-1 text-2xs font-medium uppercase",
									children: k
								}), /* @__PURE__ */ b("ul", {
									className: "space-y-0.5",
									"aria-label": k,
									children: O.map((t) => {
										let n = t.icon, r = a(t, j), s = t.rel ?? (t.target === "_blank" ? "noreferrer" : void 0);
										return /* @__PURE__ */ b("li", { children: /* @__PURE__ */ x(o, {
											href: t.href ?? t.path,
											reloadDocument: t.reloadDocument,
											target: t.target,
											rel: s,
											onClick: (e) => {
												if (t.reloadDocument) {
													E();
													return;
												}
												i(e, t.path, M, E);
											},
											"aria-current": r ? "page" : void 0,
											className: e("ui-sidebar-link flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", r ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
											children: [
												n && /* @__PURE__ */ b(n, { className: "h-4 w-4" }),
												/* @__PURE__ */ b("span", {
													className: "min-w-0 flex-1 text-sm",
													children: t.label
												}),
												t.badge && /* @__PURE__ */ b("span", {
													className: "shrink-0",
													children: t.badge
												})
											]
										}) }, `${t.label}-${t.path}`);
									})
								})]
							}), w ? w.map((e) => e.defaultCollapsed ? /* @__PURE__ */ b(p, {
								section: e,
								currentPath: j,
								mobile: !0,
								children: K(e.items)
							}, e.title) : /* @__PURE__ */ b(m, { children: K(e.items) }, e.title)) : K(D)]
						})
					]
				})]
			})
		})
	});
}
//#endregion
export { T as InternalMobileDrawer, w as MobileDrawer };
