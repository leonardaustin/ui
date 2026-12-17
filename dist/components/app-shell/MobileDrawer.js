import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { handleAppShellNavigate as n, isAppShellPathActive as r } from "./navigation.js";
import { Anchor as i } from "../../providers/LinkProvider.js";
import { useFocusTrap as a } from "../../hooks/useFocusTrap.js";
import { OverlayContext as o, useBodyScrollLock as s, useOverlayEscape as c } from "../../hooks/useOverlayStack.js";
import { mergeRefs as l } from "../../lib/mergeRefs.js";
import { PortalContainerContext as u, usePortalContainerRef as d } from "../../hooks/usePortalContainer.js";
import { useMemo as f, useRef as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
import { X as _ } from "lucide-react";
//#region src/components/app-shell/MobileDrawer.tsx
function v({ brand: e }) {
	let t = e.icon;
	return e.logo ? /* @__PURE__ */ h(m, { children: e.logo }) : /* @__PURE__ */ g("div", {
		className: "flex items-center gap-2",
		children: [t && /* @__PURE__ */ h(t, { className: "text-accent h-4.5 w-4.5" }), /* @__PURE__ */ h("span", {
			className: "text-text-primary text-sm font-semibold",
			children: e.name
		})]
	});
}
function y({ open: m, onClose: y, items: b, topBarNavItems: x = [], topBarNavLabel: S = "Primary", brand: C, currentPath: w, onNavigate: T, headerActions: E, className: D, ref: O, ...k }) {
	t("MobileDrawer", D);
	let A = p(null), [j, M] = d(A), N = f(() => l(M, O), [M, O]);
	a(A, m);
	let P = c(m, () => y(), A);
	if (s(m, A), !m) return null;
	let F = x.length > 0;
	return /* @__PURE__ */ h(o.Provider, {
		value: P,
		children: /* @__PURE__ */ h(u.Provider, {
			value: j,
			children: /* @__PURE__ */ g("div", {
				className: e("fixed inset-0 z-40", F ? "lg:hidden" : "md:hidden"),
				children: [/* @__PURE__ */ h("div", {
					className: "bg-bg-overlay fixed inset-0",
					onClick: y
				}), /* @__PURE__ */ g("div", {
					...k,
					ref: N,
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Navigation",
					className: e("ui-glass ui-glass-chrome bg-bg-sidebar border-border animate-slide-in-left fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r", D),
					children: [
						/* @__PURE__ */ g("div", {
							className: "border-border flex h-11 items-center justify-between border-b px-4",
							children: [/* @__PURE__ */ h(v, { brand: C }), /* @__PURE__ */ h("button", {
								type: "button",
								onClick: y,
								className: "text-text-tertiary hover:text-text-primary flex h-7 w-7 cursor-pointer items-center justify-center rounded",
								"aria-label": "Close menu",
								children: /* @__PURE__ */ h(_, { className: "h-4 w-4" })
							})]
						}),
						E && /* @__PURE__ */ h("div", {
							className: "border-border border-b px-4 py-2",
							children: E
						}),
						/* @__PURE__ */ g("nav", {
							className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2",
							children: [F && /* @__PURE__ */ g("div", {
								className: "border-border mb-2 border-b pb-2",
								children: [/* @__PURE__ */ h("div", {
									className: "text-text-tertiary px-3 py-1 text-2xs font-medium uppercase",
									children: S
								}), /* @__PURE__ */ h("ul", {
									className: "space-y-0.5",
									"aria-label": S,
									children: x.map((t) => {
										let a = t.icon, o = r(t, w), s = t.rel ?? (t.target === "_blank" ? "noreferrer" : void 0);
										return /* @__PURE__ */ h("li", { children: /* @__PURE__ */ g(i, {
											href: t.href ?? t.path,
											reloadDocument: t.reloadDocument,
											target: t.target,
											rel: s,
											onClick: (e) => {
												if (t.reloadDocument) {
													y();
													return;
												}
												n(e, t.path, T, y);
											},
											"aria-current": o ? "page" : void 0,
											className: e("flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", o ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
											children: [
												a && /* @__PURE__ */ h(a, { className: "h-4 w-4" }),
												/* @__PURE__ */ h("span", {
													className: "min-w-0 flex-1 text-sm",
													children: t.label
												}),
												t.badge && /* @__PURE__ */ h("span", {
													className: "shrink-0",
													children: t.badge
												})
											]
										}) }, `${t.label}-${t.path}`);
									})
								})]
							}), /* @__PURE__ */ h("ul", {
								className: "space-y-0.5",
								children: b.map((t) => {
									let a = r(t, w);
									return /* @__PURE__ */ h("li", { children: /* @__PURE__ */ g(i, {
										href: t.path,
										onClick: (e) => n(e, t.path, T, y),
										"aria-current": a ? "page" : void 0,
										className: e("flex h-10 items-center gap-3 rounded-md px-3", "cursor-pointer transition-colors duration-[100ms]", a ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
										children: [
											/* @__PURE__ */ h(t.icon, { className: "h-4 w-4" }),
											/* @__PURE__ */ h("span", {
												className: "min-w-0 flex-1 text-sm",
												children: t.label
											}),
											t.badge && /* @__PURE__ */ h("span", {
												className: "shrink-0",
												children: t.badge
											})
										]
									}) }, t.path);
								})
							})]
						})
					]
				})]
			})
		})
	});
}
//#endregion
export { y as MobileDrawer };
