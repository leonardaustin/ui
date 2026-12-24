import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { OverlayContext as n, useBodyScrollLock as r, useOverlayEscape as i } from "../../hooks/useOverlayStack.js";
import { useOverlayFocusTrap as a } from "../../hooks/useFocusTrap.js";
import { drawerVisibilityClass as o, handleAppShellNavigate as s, isAppShellPathActive as c } from "./navigation.js";
import { Anchor as l } from "../../providers/LinkProvider.js";
import { mergeRefs as u } from "../../lib/mergeRefs.js";
import { PortalContainerContext as d, usePortalContainerRef as f } from "../../hooks/usePortalContainer.js";
import { AccountColorMode as p } from "./AccountColorMode.js";
import { NavSection as m } from "./NavSection.js";
import { Fragment as h, useEffect as g, useEffectEvent as _, useMemo as v, useRef as y } from "react";
import { Fragment as b, jsx as x, jsxs as S } from "react/jsx-runtime";
import { X as C } from "lucide-react";
//#region src/components/app-shell/MobileDrawer.tsx
function w({ brand: t, onNavigate: n, onClose: r, topBar: i }) {
	let a = t.icon, o = t.href ?? (i && !t.logo ? "/" : void 0), c = t.logo || /* @__PURE__ */ S("div", {
		className: "flex min-w-0 items-center gap-2",
		children: [a && /* @__PURE__ */ x(a, { className: "text-accent h-4.5 w-4.5 shrink-0" }), /* @__PURE__ */ x("span", {
			className: "text-text-primary truncate text-sm font-semibold",
			children: t.name
		})]
	});
	return o === void 0 ? /* @__PURE__ */ x(b, { children: c }) : /* @__PURE__ */ x(l, {
		href: o,
		"aria-label": t.logo ? t.name : void 0,
		onClick: (e) => s(e, o, n, r),
		className: e("ui-brand-link", !t.logo && "min-w-0", !t.logo && i && "max-w-48", t.href !== void 0 && "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"),
		children: c
	});
}
function T(e) {
	return /* @__PURE__ */ x(E, { ...e });
}
function E({ showSidebar: b = !0, sections: T, accountLinks: E = [], showAccountColorMode: D, open: O, onClose: k, items: A, topBarNavItems: j = [], topBarNavLabel: M = "Primary", brand: N, currentPath: P, onNavigate: F, headerActions: I, className: L, ref: R, ...z }) {
	t("MobileDrawer", L);
	let B = y(null), [V, H] = f(B), U = v(() => u(H, R), [H, R]), W = i(O, () => k(), B);
	a(W, B, O), r(O, B);
	let G = j.length > 0, K = o(G, b), q = K === "lg:hidden" ? 64 : 48, J = _((e) => {
		e.matches && k();
	});
	if (g(() => {
		let e = B.current?.ownerDocument.defaultView?.matchMedia(`(width >= ${q}rem)`);
		if (!O || !e) return;
		let t = (e) => J(e);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [O, q]), !O) return null;
	let Y = T?.findIndex((e) => e.content) ?? -1, X = (t, n) => /* @__PURE__ */ x("ul", {
		className: "space-y-0.5",
		"aria-label": n,
		children: t.map((t) => {
			let n = c(t, P);
			return /* @__PURE__ */ x("li", { children: /* @__PURE__ */ S(l, {
				href: t.path,
				onClick: (e) => s(e, t.path, F, k),
				"aria-current": n ? "page" : void 0,
				className: e("ui-sidebar-link flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", n ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
				children: [
					/* @__PURE__ */ x(t.icon, { className: "h-4 w-4" }),
					/* @__PURE__ */ x("span", {
						className: "min-w-0 flex-1 text-sm",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ x("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}) }, t.path);
		})
	}), Z = (E.length > 0 || D) && /* @__PURE__ */ S(m, {
		section: {
			title: "Account",
			items: E
		},
		mobile: !0,
		plainHeading: !0,
		children: [E.length > 0 && X(E, "Account"), D && /* @__PURE__ */ x(p, { mobile: !0 })]
	});
	return /* @__PURE__ */ x(n.Provider, {
		value: W,
		children: /* @__PURE__ */ x(d.Provider, {
			value: V,
			children: /* @__PURE__ */ S("div", {
				className: e("fixed inset-0 z-40", K),
				children: [/* @__PURE__ */ x("div", {
					className: "bg-bg-overlay fixed inset-0",
					onClick: k
				}), /* @__PURE__ */ S("div", {
					...z,
					ref: U,
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Navigation",
					className: e(G ? "ui-drawer-lg" : "ui-drawer-md", "ui-glass ui-glass-chrome bg-bg-sidebar border-border animate-slide-in-left fixed inset-y-0 left-0 z-50 mt-[var(--titlebar-height,0px)] flex w-64 flex-col border-r", L),
					children: [
						/* @__PURE__ */ S("div", {
							className: "border-border flex h-11 items-center justify-between border-b px-4",
							children: [/* @__PURE__ */ x(w, {
								brand: N,
								onNavigate: F,
								onClose: k
							}), /* @__PURE__ */ x("button", {
								type: "button",
								onClick: k,
								className: "text-text-tertiary hover:text-text-primary flex h-7 w-7 cursor-pointer items-center justify-center rounded",
								"aria-label": "Close menu",
								children: /* @__PURE__ */ x(C, { className: "h-4 w-4" })
							})]
						}),
						I && /* @__PURE__ */ x("div", {
							className: "border-border border-b px-4 py-2",
							children: I
						}),
						/* @__PURE__ */ S("nav", {
							className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2",
							children: [
								G && /* @__PURE__ */ S("div", {
									className: "border-border mb-2 border-b pb-2",
									children: [/* @__PURE__ */ x("div", {
										className: "text-text-tertiary px-3 py-1 text-2xs font-medium uppercase",
										children: M
									}), /* @__PURE__ */ x("ul", {
										className: "space-y-0.5",
										"aria-label": M,
										children: j.map((t) => {
											let n = t.icon, r = c(t, P), i = t.rel ?? (t.target === "_blank" ? "noreferrer" : void 0);
											return /* @__PURE__ */ x("li", { children: /* @__PURE__ */ S(l, {
												href: t.href ?? t.path,
												reloadDocument: t.reloadDocument,
												target: t.target,
												rel: i,
												onClick: (e) => {
													if (t.reloadDocument) {
														k();
														return;
													}
													s(e, t.path, F, k);
												},
												"aria-current": r ? "page" : void 0,
												className: e("ui-sidebar-link flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", r ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
												children: [
													n && /* @__PURE__ */ x(n, { className: "h-4 w-4" }),
													/* @__PURE__ */ x("span", {
														className: "min-w-0 flex-1 text-sm",
														children: t.label
													}),
													t.badge && /* @__PURE__ */ x("span", {
														className: "shrink-0",
														children: t.badge
													})
												]
											}) }, `${t.label}-${t.path}`);
										})
									})]
								}),
								T ? T.map((e, t) => {
									let n = !e.defaultCollapsed && !e.content;
									return n && !e.items.length ? null : /* @__PURE__ */ S(h, { children: [t === Y && Z, n && Y < 0 ? X(e.items) : /* @__PURE__ */ x(m, {
										section: e,
										currentPath: P,
										mobile: !0,
										plainHeading: n,
										onFollowLink: k,
										children: e.items.length > 0 && X(e.items, n ? e.title : void 0)
									})] }, e.title);
								}) : X(A),
								Y < 0 && Z
							]
						})
					]
				})]
			})
		})
	});
}
//#endregion
export { w as Brand, E as InternalMobileDrawer, T as MobileDrawer };
