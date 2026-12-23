import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useFocusTrap as n } from "../../hooks/useFocusTrap.js";
import { drawerVisibilityClass as r, handleAppShellNavigate as i, isAppShellPathActive as a } from "./navigation.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { OverlayContext as s, useBodyScrollLock as c, useOverlayEscape as l } from "../../hooks/useOverlayStack.js";
import { mergeRefs as u } from "../../lib/mergeRefs.js";
import { PortalContainerContext as d, usePortalContainerRef as f } from "../../hooks/usePortalContainer.js";
import { NavSection as p } from "./NavSection.js";
import { Fragment as m, useMemo as h, useRef as g } from "react";
import { Fragment as _, jsx as v, jsxs as y } from "react/jsx-runtime";
import { X as b } from "lucide-react";
//#region src/components/app-shell/MobileDrawer.tsx
function x({ brand: e }) {
	let t = e.icon;
	return e.logo ? /* @__PURE__ */ v(_, { children: e.logo }) : /* @__PURE__ */ y("div", {
		className: "flex items-center gap-2",
		children: [t && /* @__PURE__ */ v(t, { className: "text-accent h-4.5 w-4.5" }), /* @__PURE__ */ v("span", {
			className: "text-text-primary text-sm font-semibold",
			children: e.name
		})]
	});
}
function S(e) {
	return /* @__PURE__ */ v(C, { ...e });
}
function C({ showSidebar: _ = !0, sections: S, open: C, onClose: w, items: T, topBarNavItems: E = [], topBarNavLabel: D = "Primary", brand: O, currentPath: k, onNavigate: A, headerActions: j, className: M, ref: N, ...P }) {
	t("MobileDrawer", M);
	let F = g(null), [I, L] = f(F), R = h(() => u(L, N), [L, N]);
	n(F, C);
	let z = l(C, () => w(), F);
	if (c(C, F), !C) return null;
	let B = (t) => /* @__PURE__ */ v("ul", {
		className: "space-y-0.5",
		children: t.map((t) => {
			let n = a(t, k);
			return /* @__PURE__ */ v("li", { children: /* @__PURE__ */ y(o, {
				href: t.path,
				onClick: (e) => i(e, t.path, A, w),
				"aria-current": n ? "page" : void 0,
				className: e("ui-sidebar-link flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", n ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
				children: [
					/* @__PURE__ */ v(t.icon, { className: "h-4 w-4" }),
					/* @__PURE__ */ v("span", {
						className: "min-w-0 flex-1 text-sm",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ v("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}) }, t.path);
		})
	}), V = E.length > 0;
	return /* @__PURE__ */ v(s.Provider, {
		value: z,
		children: /* @__PURE__ */ v(d.Provider, {
			value: I,
			children: /* @__PURE__ */ y("div", {
				className: e("fixed inset-0 z-40", r(V, _)),
				children: [/* @__PURE__ */ v("div", {
					className: "bg-bg-overlay fixed inset-0",
					onClick: w
				}), /* @__PURE__ */ y("div", {
					...P,
					ref: R,
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Navigation",
					className: e(V ? "ui-drawer-lg" : "ui-drawer-md", "ui-glass ui-glass-chrome bg-bg-sidebar border-border animate-slide-in-left fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r", M),
					children: [
						/* @__PURE__ */ y("div", {
							className: "border-border flex h-11 items-center justify-between border-b px-4",
							children: [/* @__PURE__ */ v(x, { brand: O }), /* @__PURE__ */ v("button", {
								type: "button",
								onClick: w,
								className: "text-text-tertiary hover:text-text-primary flex h-7 w-7 cursor-pointer items-center justify-center rounded",
								"aria-label": "Close menu",
								children: /* @__PURE__ */ v(b, { className: "h-4 w-4" })
							})]
						}),
						j && /* @__PURE__ */ v("div", {
							className: "border-border border-b px-4 py-2",
							children: j
						}),
						/* @__PURE__ */ y("nav", {
							className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2",
							children: [V && /* @__PURE__ */ y("div", {
								className: "border-border mb-2 border-b pb-2",
								children: [/* @__PURE__ */ v("div", {
									className: "text-text-tertiary px-3 py-1 text-2xs font-medium uppercase",
									children: D
								}), /* @__PURE__ */ v("ul", {
									className: "space-y-0.5",
									"aria-label": D,
									children: E.map((t) => {
										let n = t.icon, r = a(t, k), s = t.rel ?? (t.target === "_blank" ? "noreferrer" : void 0);
										return /* @__PURE__ */ v("li", { children: /* @__PURE__ */ y(o, {
											href: t.href ?? t.path,
											reloadDocument: t.reloadDocument,
											target: t.target,
											rel: s,
											onClick: (e) => {
												if (t.reloadDocument) {
													w();
													return;
												}
												i(e, t.path, A, w);
											},
											"aria-current": r ? "page" : void 0,
											className: e("ui-sidebar-link flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", r ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
											children: [
												n && /* @__PURE__ */ v(n, { className: "h-4 w-4" }),
												/* @__PURE__ */ v("span", {
													className: "min-w-0 flex-1 text-sm",
													children: t.label
												}),
												t.badge && /* @__PURE__ */ v("span", {
													className: "shrink-0",
													children: t.badge
												})
											]
										}) }, `${t.label}-${t.path}`);
									})
								})]
							}), S ? S.map((e) => e.defaultCollapsed ? /* @__PURE__ */ v(p, {
								section: e,
								currentPath: k,
								mobile: !0,
								children: B(e.items)
							}, e.title) : /* @__PURE__ */ v(m, { children: B(e.items) }, e.title)) : B(T)]
						})
					]
				})]
			})
		})
	});
}
//#endregion
export { C as InternalMobileDrawer, S as MobileDrawer };
