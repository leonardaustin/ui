import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { isContentOnly as r } from "./navContent.js";
import { handleAppShellNavigate as i, isAppShellPathActive as a, navigateToPath as o } from "./navigation.js";
import { NavigateContext as s } from "../../providers/NavigateContext.js";
import { Anchor as c } from "../../providers/LinkProvider.js";
import { usePortalContainer as l } from "../../hooks/usePortalContainer.js";
import { useSettings as u } from "../../hooks/useSettings.js";
import { AccountColorMode as d } from "./AccountColorMode.js";
import { NavSection as f } from "./NavSection.js";
import { useAnchoredPopup as p } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as m } from "../../hooks/useDismiss.js";
import { usesThemeAccent as h } from "../../providers/accentColors.js";
import { Avatar as g } from "../ui/Avatar.js";
import { ResizeHandle as _ } from "../ui/ResizeHandle.js";
import { useToast as v } from "../ui/Toast.js";
import { StudioAccentControls as y } from "./StudioAccentControls.js";
import { use as b, useCallback as x, useId as S, useRef as C, useState as w } from "react";
import { Fragment as T, jsx as E, jsxs as D } from "react/jsx-runtime";
import { Accessibility as O, Check as k, ChevronsUpDown as A, LogOut as j, Monitor as M, Moon as N, Settings as P, Sun as F } from "lucide-react";
import { createPortal as I } from "react-dom";
//#region src/components/app-shell/Sidebar.tsx
var L = 48, R = {
	side: "right",
	align: "end",
	gap: 6
};
function z({ item: t, collapsed: n, currentPath: r, onNavigate: o }) {
	let s = a(t, r);
	return /* @__PURE__ */ D(c, {
		href: t.path,
		onClick: (e) => i(e, t.path, o),
		"aria-current": s ? "page" : void 0,
		className: e("ui-sidebar-link font-navigation relative flex items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", n ? "mx-auto w-[2em] justify-center" : "", s ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: n ? t.label : void 0,
		children: [
			s && /* @__PURE__ */ E("div", {
				className: "ui-sidebar-link-marker bg-accent absolute left-0 w-0.5 rounded-md",
				style: {
					top: "0.3em",
					bottom: "0.3em"
				}
			}),
			/* @__PURE__ */ E("span", {
				className: "shrink-0",
				children: /* @__PURE__ */ E(t.icon, { className: "h-3.5 w-3.5" })
			}),
			!n && /* @__PURE__ */ E("span", {
				className: "ui-sidebar-link-label min-w-0 flex-1 truncate text-xs",
				children: t.label
			}),
			!n && t.badge && /* @__PURE__ */ E("span", {
				className: "ml-auto shrink-0",
				children: t.badge
			})
		]
	});
}
function B({ brand: t, collapsed: n }) {
	let r = t.icon, i = t.name.trim().charAt(0).toUpperCase();
	return t.logo && !n ? /* @__PURE__ */ E("div", {
		className: "flex min-w-0 items-center gap-2 px-2",
		children: t.logo
	}) : /* @__PURE__ */ D("div", {
		className: e("flex min-w-0 items-center gap-2 px-2", n && "mx-auto justify-center px-0"),
		children: [r ? /* @__PURE__ */ E(r, { className: "text-accent h-3.5 w-3.5 shrink-0" }) : n && i && /* @__PURE__ */ E("span", {
			className: "text-accent-fg shrink-0 text-xs font-bold",
			children: i
		}), !n && /* @__PURE__ */ E("span", {
			className: "text-text-primary truncate text-xs font-semibold",
			children: t.name
		})]
	});
}
var V = "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]";
function H(e) {
	return e.role ?? e.email;
}
function U({ collapsed: t, accounts: n, links: r, showColorMode: s, currentPath: u, initialAccountIndex: f = 0, onAccountChange: h, onSignOut: _, signOutPath: v, signOutLabel: y = "Sign out", onNavigate: b, openPath: S }) {
	let [O, M] = w(!1), N = l(), [P, F] = w(() => Math.min(f, Math.max(n.length - 1, 0))), L = C(null), z = C(null), B = x(() => M(!1), []);
	function U() {
		let e = z.current?.ownerDocument.activeElement;
		e && z.current?.contains(e) && L.current?.focus({ preventScroll: !0 }), M(!1);
	}
	m(O, (e) => e === "escape" ? U() : B(), [z], [L]), p(O, L, z, {
		...R,
		onAnchorHidden: B
	});
	let W = n[P] ?? n[0], G = !!(_ || v);
	function K() {
		M(!O);
	}
	function q(e, t) {
		F(t), h?.(e, t), M(!1);
	}
	function J() {
		M(!1), _ ? _() : v && o(v, S);
	}
	return W ? /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ D("button", {
		type: "button",
		ref: L,
		onClick: K,
		className: e("font-navigation flex w-full cursor-pointer items-center gap-2 rounded px-2 transition-colors duration-[100ms]", "text-text-secondary hover:text-text-primary hover:bg-bg-hover", t && "justify-center px-0"),
		style: { height: "2.5em" },
		title: t ? W.name : void 0,
		children: [/* @__PURE__ */ E(g, {
			name: W.name,
			src: W.avatarSrc,
			size: "sm"
		}), !t && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ D("div", {
			className: "min-w-0 flex-1 text-left",
			children: [/* @__PURE__ */ E("p", {
				className: "text-text-primary truncate text-xs leading-tight font-medium",
				children: W.name
			}), H(W) && /* @__PURE__ */ E("p", {
				className: "text-2xs text-text-tertiary truncate leading-tight",
				children: H(W)
			})]
		}), /* @__PURE__ */ E(A, { className: "text-text-tertiary h-3 w-3 shrink-0" })] })]
	}), O && I(/* @__PURE__ */ E("div", {
		ref: z,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] flex w-56 flex-col rounded-md border shadow-lg",
		style: { maxHeight: "calc(100dvh - var(--titlebar-height, 0px) - 16px)" },
		children: /* @__PURE__ */ D("div", {
			className: "min-h-0 overflow-y-auto py-1",
			style: { borderRadius: "inherit" },
			children: [
				n.length === 1 ? /* @__PURE__ */ D("div", {
					className: "font-navigation px-3 py-1.5",
					children: [/* @__PURE__ */ E("p", {
						className: "text-text-primary truncate text-xs leading-tight",
						children: W.name
					}), W.email && /* @__PURE__ */ E("p", {
						className: "text-2xs text-text-tertiary mt-0.5 truncate leading-tight",
						children: W.email
					})]
				}) : /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E("p", {
					className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
					children: "Accounts"
				}), n.map((t, n) => /* @__PURE__ */ D("button", {
					type: "button",
					onClick: () => q(t, n),
					className: e(V, "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-8 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]"),
					children: [
						/* @__PURE__ */ E(g, {
							name: t.name,
							src: t.avatarSrc,
							size: "sm"
						}),
						/* @__PURE__ */ D("div", {
							className: "min-w-0 flex-1 text-left",
							children: [/* @__PURE__ */ E("p", {
								className: "text-text-primary truncate text-xs leading-tight",
								children: t.name
							}), t.email && /* @__PURE__ */ E("p", {
								className: "text-2xs text-text-tertiary truncate leading-tight",
								children: t.email
							})]
						}),
						n === P && /* @__PURE__ */ E(k, { className: "text-accent h-3.5 w-3.5 shrink-0" })
					]
				}, `${t.name}-${t.email ?? n}`))] }),
				r.length > 0 && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E("div", { className: "border-border my-1 border-t" }), r.map((t) => {
					let n = a(t, u);
					return /* @__PURE__ */ D(c, {
						href: t.path,
						onClick: (e) => i(e, t.path, b, U),
						"aria-current": n ? "page" : void 0,
						className: e(V, "font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]", n ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
						children: [
							/* @__PURE__ */ E(t.icon, { className: "h-3.5 w-3.5 shrink-0" }),
							/* @__PURE__ */ E("span", {
								className: "min-w-0 flex-1 truncate",
								children: t.label
							}),
							t.badge && /* @__PURE__ */ E("span", {
								className: "shrink-0",
								children: t.badge
							})
						]
					}, t.path);
				})] }),
				s && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ E(d, {})] }),
				G && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ D("button", {
					type: "button",
					onClick: J,
					className: e(V, "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]"),
					children: [/* @__PURE__ */ E(j, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ E("span", { children: y })]
				})] })
			]
		})
	}), N ?? document.body)] }) : null;
}
function W({ collapsed: t, settingsPath: n, settingsLabel: r = "All Settings", onOpenSettings: i, onNavigate: a }) {
	let [s, c] = w(!1), d = l(), f = C(null), g = C(null), { resolvedTheme: _, fixedAccent: b, reducedMotion: S, setReducedMotion: A, colorMode: j, setColorMode: L } = u(), { toast: z } = v(), B = !!(n || i), V = x(() => c(!1), []);
	m(s, V, [g], [f]), p(s, f, g, {
		...R,
		onAnchorHidden: V
	});
	function H() {
		c(!s);
	}
	function U() {
		c(!1), i ? i() : n && o(n, a);
	}
	return /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ D("button", {
		type: "button",
		ref: f,
		onClick: H,
		className: e("font-navigation relative flex w-full items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", t ? "mx-auto w-[2em] justify-center" : "", s ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: t ? "Settings" : void 0,
		children: [/* @__PURE__ */ E(P, { className: "h-3.5 w-3.5 shrink-0" }), !t && /* @__PURE__ */ E("span", {
			className: "truncate text-xs",
			children: "Settings"
		})]
	}), s && I(/* @__PURE__ */ D("div", {
		ref: g,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-64 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ E("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Mode"
			}),
			[
				{
					value: "dark",
					label: "Dark",
					Icon: N
				},
				{
					value: "light",
					label: "Light",
					Icon: F
				},
				{
					value: "system",
					label: "System",
					Icon: M
				}
			].map(({ value: e, label: t, Icon: n }) => /* @__PURE__ */ D("button", {
				type: "button",
				onClick: () => L(e),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ E(n, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ E("span", {
						className: "flex-1 text-left",
						children: t
					}),
					j === e && /* @__PURE__ */ E(k, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, e)),
			!b && !h(_) && /* @__PURE__ */ D(T, { children: [
				/* @__PURE__ */ E("div", { className: "border-border my-1 border-t" }),
				/* @__PURE__ */ E("p", {
					className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
					children: "Accent"
				}),
				/* @__PURE__ */ E("div", {
					className: "flex flex-col gap-2 px-3 pb-2",
					children: /* @__PURE__ */ E(y, { compact: !0 })
				})
			] }),
			/* @__PURE__ */ E("div", { className: "border-border my-1 border-t" }),
			/* @__PURE__ */ D("button", {
				type: "button",
				onClick: () => {
					A(!S), z({
						tone: "info",
						message: S ? "Animations enabled" : "Animations disabled"
					});
				},
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ E(O, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ E("span", {
						className: "flex-1 text-left",
						children: "Reduced Motion"
					}),
					S && /* @__PURE__ */ E(k, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}),
			B && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ D("button", {
				type: "button",
				onClick: U,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ E(P, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ E("span", {
					className: "flex-1 text-left",
					children: r
				})]
			})] })
		]
	}), d ?? document.body)] });
}
function G({ navSections: a, brand: o, accounts: l = [], accountLinks: d = [], showAccountColorMode: p, initialAccountIndex: m, onAccountChange: h, onSignOut: g, signOutPath: v, signOutLabel: y, hideSettingsFooter: x, showResizeHandle: C, settingsPath: T, settingsLabel: O, onOpenSettings: k, currentPath: A, onNavigate: j, headerActions: M, className: N, ref: P, id: F, ...I }) {
	t("Sidebar", N);
	let R = j ?? b(s)?.open, { sidebarCollapsed: V, sidebarWidth: H, setSidebarWidth: G } = u(), K = S(), q = F ?? K, [J, Y] = w(!1), { href: X } = o, Z = /* @__PURE__ */ E(B, {
		brand: o,
		collapsed: V
	});
	return /* @__PURE__ */ D("aside", {
		...I,
		ref: P,
		id: q,
		className: e("ui-glass ui-glass-chrome bg-bg-secondary relative hidden shrink-0 flex-col border-r md:flex", !J && "transition-[width] duration-[200ms] ease-out", "border-border", N),
		style: { width: V ? L : H },
		children: [
			!V && /* @__PURE__ */ E(_, {
				controls: q,
				showGrip: C,
				label: "Resize sidebar",
				side: "left",
				value: H,
				min: 140,
				max: 400,
				onResize: (e) => G(n(e ?? 220, 140, 400)),
				onResizing: Y
			}),
			/* @__PURE__ */ E("div", {
				className: e("border-border flex shrink-0 items-center border-b", (!V || X === void 0) && "px-2"),
				style: { height: "var(--topbar-height)" },
				children: X === void 0 ? Z : /* @__PURE__ */ E(c, {
					href: X,
					"aria-label": V || o.logo ? o.name : void 0,
					title: V ? o.name : void 0,
					onClick: (e) => i(e, X, j),
					className: e("ui-brand-link min-w-0 focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", V && "mx-auto flex w-[2em] items-center"),
					style: V ? { height: "2em" } : void 0,
					children: Z
				})
			}),
			!V && M && /* @__PURE__ */ E("div", {
				className: "border-border shrink-0 border-b px-2 py-2",
				children: M
			}),
			/* @__PURE__ */ E("nav", {
				className: "flex-1 overflow-y-auto px-2 py-2",
				children: a.map((e, t) => /* @__PURE__ */ D(f, {
					section: e,
					currentPath: A,
					rail: V,
					children: [V && !a.slice(0, t).every(r) && /* @__PURE__ */ E("hr", { className: "border-border mx-auto my-1.5 w-4/5" }), e.items.length > 0 && /* @__PURE__ */ E("ul", {
						className: "flex flex-col gap-1",
						children: e.items.map((e) => /* @__PURE__ */ E("li", { children: /* @__PURE__ */ E(z, {
							item: e,
							collapsed: V,
							currentPath: A,
							onNavigate: j
						}) }, e.path))
					})]
				}, e.title))
			}),
			(!x || l.length > 0) && /* @__PURE__ */ D("div", {
				className: "shrink-0 px-2 py-1.5",
				children: [!x && /* @__PURE__ */ E(W, {
					collapsed: V,
					settingsPath: T,
					settingsLabel: O,
					onOpenSettings: k,
					onNavigate: R
				}), l.length > 0 && /* @__PURE__ */ E("div", {
					className: e(!x && "border-border mt-2 border-t pt-2"),
					children: /* @__PURE__ */ E(U, {
						collapsed: V,
						accounts: l,
						links: d,
						showColorMode: p,
						currentPath: A,
						initialAccountIndex: m,
						onAccountChange: h,
						onSignOut: g,
						signOutPath: v,
						signOutLabel: y,
						onNavigate: j,
						openPath: R
					})
				})]
			})
		]
	});
}
//#endregion
export { G as Sidebar };
